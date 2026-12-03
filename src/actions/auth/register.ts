"use server";

import { createEmailVerificationToken } from "@/db/queries/tokens";
import { actionFailure } from "@/lib/utils/action-result";
import { sendVerificationToken } from "@/lib/email";
import { registerSchema } from "@/lib/validation/auth";
import { redirect } from "next/navigation";
import { parseFormData } from "@/lib/utils/form-data-parser";
import { withDbErrors } from "@/db/utils/errors";
import { userDbErrors } from "@/db/utils/errors/users";
import { createUserAggregate } from "@/db/queries/users";

export default async function registerAction(_: unknown, data: FormData) {
    const validationResult = parseFormData(registerSchema, data);
    if(!validationResult.success) {
        const {name, email} = validationResult.rawData;
        return actionFailure(validationResult.errors).data({name, email}).build();
    }

    const {name, email, password} = validationResult.data;

    const result = await withDbErrors(() => createUserAggregate(name, email, password), userDbErrors);
    if(!result.ok) {
        return actionFailure().errors(result.error).data({name, email}).build();
    }

    const {id} = result.value;

    const token = await createEmailVerificationToken(id);
    await sendVerificationToken(email, token.code);

    redirect(`/auth/verify-email?userId=${id}`);
}