"use server";

import { validateRequest } from "@/lib/auth/session";
import { getUserById, updateUser } from "@/db/queries/users";
import { hasPermission } from "@/lib/auth/permissions";
import { updateProfileSchema } from "@/lib/validation/user";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { parseFormData } from "@/lib/utils/form-data-parser";
import { refresh, revalidatePath } from "next/cache";

export default async function updateProfileAction(_: unknown, data: FormData) {
    const validationResult = parseFormData(updateProfileSchema, data);
    if(!validationResult.success) {
        return actionFailure(validationResult.errors).build();
    }

    const {id, name} = validationResult.data;

    const [session, user] = await Promise.all([validateRequest(), getUserById(id)]);
    if(!session.user || ! user) {
        return  actionFailure().build();
    }

    if(user.id !== session.user.id && !hasPermission(session.user, "user:update:profile")) {
        return  actionFailure().message("You dont have permission to update user's profile").build();
    }
    
    await updateUser(user.id, {name});

    revalidatePath("/admin/users");
    refresh();
    
    return  actionSuccess().build();
}