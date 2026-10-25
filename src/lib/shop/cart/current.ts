import { getItemsByCartId, getItemsByUserId } from "@/db/queries/carts";
import { validateRequest } from "@/lib/auth/session"
import { cookies } from "next/headers";
import { CART_COOKIE } from "./constants";

export const getCurrentCartId = async () => {
    
}

export const getCurrentCartItems = async () => {
    const {user} = await validateRequest();
    if(user) return await getItemsByUserId(user.id);

    const cartId = (await cookies()).get(CART_COOKIE)?.value;
    if(!cartId) return [];

    return await getItemsByCartId(cartId);
}