"use server";

import { addCartItemAggregate } from "@/db/queries/cart-items";
import { withDbErrors } from "@/db/utils/errors";
import { cartItemDbErrors } from "@/db/utils/errors/cart-items";
import { validateRequest } from "@/lib/auth/session";
import { getOrCreateCurrentCart } from "@/lib/shop/cart/current";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";

export default async function addToCartAction(productId: string, variantId: string, quantity: number) {
    const {user} = await validateRequest();
    const cart = await getOrCreateCurrentCart(user?.id);
    
    const result = await withDbErrors(() => addCartItemAggregate(cart.id, variantId, quantity), cartItemDbErrors);
    if(!result.ok) {
        return actionFailure().message(result.error).build();
    }

    if(!result.value) {
        return actionFailure().message("Failed to add product to basket.").build();
    }

    return actionSuccess().data({item: result.value}).build();
}