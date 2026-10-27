import db from "..";
import { carts } from "../schema";
import { and, asc, eq, isNull, SQL, sql } from "drizzle-orm";
import { Executor, first, newId, one } from "../utils/helpers";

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