"use server";

import { updateCartItemQuantityOrDelete } from "@/db/queries/cart-items";
import { withDbErrors } from "@/db/utils/errors";
import { cartItemDbErrors } from "@/db/utils/errors/cart-items";
import { validateRequest } from "@/lib/auth/session";
import { getOrCreateCurrentCart } from "@/lib/shop/cart/current";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { revalidatePath } from "next/cache";

export default async function updateCartItemAction(itemId: string, quantity: number) {
    const {user} = await validateRequest();
    const cart = await getOrCreateCurrentCart(user?.id);

    const result = await withDbErrors(() => updateCartItemQuantityOrDelete(cart.id, itemId, quantity), cartItemDbErrors);
    if(!result.ok) return actionFailure().message(result.error).build();
    else if(!result.value) return actionFailure().message("Item not found").build();

    revalidatePath("/", "layout");

    return actionSuccess().build();
}