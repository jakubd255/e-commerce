"use server";

import { addCartItem, getOrCreateGuestCart, getOrCreateUserCart } from "@/db/queries/carts";
import { validateRequest } from "@/lib/auth/session";
import { actionSuccess } from "@/lib/utils/action-result";
import { revalidatePath } from "next/cache";

export default async function addToCartAction(productId: string, variantId: string, quantity: number) {
    const {user} = await validateRequest();

    const cartId = user ? await getOrCreateUserCart(user.id) : await getOrCreateGuestCart();
    
    await addCartItem(cartId, variantId, quantity);
    
    revalidatePath("/", "layout");

    return actionSuccess().build();
}