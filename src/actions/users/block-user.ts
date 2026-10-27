"use server";

import { updateUser } from "@/db/queries/users";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { validateRequest } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/permissions";
import { revalidatePath } from "next/cache";
import { logUserBlocked, logUserUnlocked } from "@/db/queries/audit-logs";

export default async function blockUserAction(id: string, blocked: boolean) {
    const session = await validateRequest();
    if(!hasPermission(session.user, "user:update:security")) {
        return actionFailure().message("You dont have permission to block and unlock users").build();
    }

    const user = await updateUser(id, {blocked});
    if(!user) {
        return actionFailure().build();
    }

    if(blocked) {
        await logUserUnlocked(session.user!.id, user.id);
    }
    else {
        await logUserBlocked(session.user!.id, user.id);
    }

    revalidatePath("/admin/users");

    return actionSuccess().message(blocked ? "Successfully blocked user" : "Successfully unlocked user").build();
}