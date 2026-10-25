"use server";

import { deleteItemById } from "@/db/queries/carts";
import { actionSuccess } from "@/lib/utils/action-result";
import { revalidatePath } from "next/cache";

export default async function deleteCartItemAction(itemId: string) {
    await deleteItemById(itemId);
        
    revalidatePath("/", "layout");

    return actionSuccess().build();
}