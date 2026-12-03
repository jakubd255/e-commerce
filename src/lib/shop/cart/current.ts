import { createCart, getCartByUserId, getGuestCartById, getOrCreateUserCart } from "@/db/queries/carts";
import { cookies } from "next/headers";
import { CART_COOKIE } from "./constants";
import { validateRequest } from "@/lib/auth/session";
import { getCartItemsByCartId } from "@/db/queries/cart-items";

const cookieOptions = {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30
} as const;

const getGuestCart = async () => {
    const id = (await cookies()).get(CART_COOKIE)?.value;
    return id ? getGuestCartById(id) : null;
}

const getOrCreateGuestCart = async () => {
    const existing = await getGuestCart();
    if(existing) return existing;

    const cart = await createCart();
    (await cookies()).set(CART_COOKIE, cart.id, cookieOptions);
    return cart;
}

export const getCurrentCart = async (userId?: string | null) =>
    userId ? getCartByUserId(userId) : getGuestCart();

export const getOrCreateCurrentCart = async (userId?: string | null) =>
    userId ? getOrCreateUserCart(userId) : getOrCreateGuestCart();

export const getCurrentCartItems = async () => {
    const {user} = await validateRequest();
    
    const cart = await getCurrentCart(user?.id);
    if(!cart) return [];

    return await getCartItemsByCartId(cart.id);
}