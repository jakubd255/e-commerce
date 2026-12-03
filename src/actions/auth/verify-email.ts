"use server";

import { getTokenByCode } from "@/db/queries/tokens";
import { getUserById, updateUser } from "@/db/queries/users";
import { createSessionCookie } from "@/lib/auth/session";
import { mergeCart } from "@/lib/shop/cart/merge";
import { actionFailure } from "@/lib/utils/action-result";
import { parseFormData } from "@/lib/utils/form-data-parser";
import { verifyEmailSchema } from "@/lib/validation/auth";
import { redirect } from "next/navigation";

export default async function verifyEmailAction(_: unknown, data: FormData) {
    const validationResult = parseFormData(verifyEmailSchema, data);
    if(!validationResult.success) {
        return actionFailure(validationResult.errors).build();
    }

    const {userId, code} = validationResult.data;

    const user = await getUserById(userId);
    if(!user) {
        return actionFailure().build();
    }

    const token = await getTokenByCode(code);
    if(!token || token.userId !== userId || token.expiresAt < new Date()) {
        return actionFailure({code: ["Invalid verification code"]}).build();
    }

    if(!user.verified) {
        await updateUser(userId, {verified: true});
        await createSessionCookie(userId);
        await mergeCart(userId);
    }
    else if(user.pendingEmail) {
        await updateUser(user.id, {email: user.pendingEmail, pendingEmail: null});
    }

    redirect("/");
}