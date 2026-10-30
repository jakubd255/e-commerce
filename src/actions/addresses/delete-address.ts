"use server";

import { deleteAddressById } from "@/db/queries/addresses";
import { validateRequest } from "@/lib/auth/session";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { refresh } from "next/cache";

export default async function deleteAddressAction(id: string) {
    const {user} = await validateRequest();
    if(!user) {
        return actionFailure().build();
    }

    const address = await deleteAddressById(id, user.id);
    if(!address) {
        return actionFailure().message("Failed to delete address.").build();
    }

    refresh();

    return actionSuccess().build();
}