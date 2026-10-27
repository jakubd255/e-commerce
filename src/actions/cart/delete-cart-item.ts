"use server";

import { deleteCartItemById } from "@/db/queries/cart-items";
import { validateRequest } from "@/lib/auth/session";
import { getOrCreateCurrentCart } from "@/lib/shop/cart/current";
import { actionSuccess } from "@/lib/utils/action-result";
import { revalidatePath } from "next/cache";

export default async function deleteCartItemAction(itemId: string) {
    const {user} = await validateRequest();
    const cart = await getOrCreateCurrentCart(user?.id);

    await deleteCartItemById(cart.id, itemId);
        
    revalidatePath("/", "layout");

    return actionSuccess().build();
}