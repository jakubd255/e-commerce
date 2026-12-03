import db from "..";
import { carts } from "../schema";
import { and, eq, isNull } from "drizzle-orm";
import { Executor, first, newId, one } from "../utils/helpers";
import { Cart } from "../schema/carts";
import { createOrIncrementCartItem, getCartItemsByCartId } from "./cart-items";

export const createCart = async (userId?: string | null, exec: Executor = db) => {
    const id = newId();

    return one(await exec
        .insert(carts)
        .values({id, userId: userId ?? null})
        .returning());
}

export const getCartByUserId = async (userId: string, exec: Executor = db) => {
    return await exec.query.carts.findFirst({
        where: eq(carts.userId, userId)
    }) ?? null;
}

export const getGuestCartById = async (id: string, exec: Executor = db) => {
    return await exec.query.carts.findFirst({
        where: and(eq(carts.id, id), isNull(carts.userId))
    }) ?? null;
}

export const getOrCreateUserCart = async (userId: string, exec: Executor = db) => {
    const existing = await getCartByUserId(userId, exec);
    if(existing) return existing;
    return createCart(userId, exec);
}

export const updateCartUpdatedAt = async (id: string, exec: Executor = db) => {
    return first(await exec
        .update(carts)
        .set({updatedAt: new Date()})
        .where(eq(carts.id, id))
        .returning());
}

export const deleteCartById = async (id: string, exec: Executor = db) => {
    return first(await exec
        .delete(carts)
        .where(eq(carts.id, id))
        .returning());
}

export const mergeGuestCartAggregate = async (guestCart: Cart | null = null, userId: string) => {
    return await db.transaction(async tx => {
        if(!guestCart || !userId) {
            return null;
        }

        const userCart = await getOrCreateUserCart(userId, tx);
        if(guestCart.id === userCart.id) {
            return userCart;
        }

        const guestItems = await getCartItemsByCartId(guestCart.id, tx);
        for(const item of guestItems) {
            if(item.variantId) {
                await createOrIncrementCartItem(userCart.id, item.variantId, item.quantity, tx);
            }
        }

        await deleteCartById(guestCart.id, tx);
        await updateCartUpdatedAt(userCart.id, tx);

        return userCart;
    });
}