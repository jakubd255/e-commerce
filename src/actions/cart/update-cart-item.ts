"use server";

import { updateItemQuantity } from "@/db/queries/carts";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { revalidatePath } from "next/cache";

export default async function updateCartItemAction(itemId: string, quantity: number) {
    const result = await updateItemQuantity(itemId, quantity);
    if(!result) return actionFailure().message("Item not found").build();

    revalidatePath("/", "layout");

    return actionSuccess().build();
}