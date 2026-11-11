import { and, AnyColumn, asc, eq, inArray, SQL, sql } from "drizzle-orm";
import { cartItems, carts, productVariants } from "../schema";
import { Executor, first, newId, one } from "../utils/helpers";
import db from "..";
import { MAX_ITEM_QUANTITY } from "@/lib/shop/cart/constants";
import { updateCartUpdatedAt } from "./carts";

const stockOf = (variantId: string | AnyColumn) =>
    sql`(select ${productVariants.stock} from ${productVariants} where ${productVariants.id} = ${variantId})`;

const limited = (quantity: SQL | number, variantId: string | AnyColumn) =>
    sql`least(${quantity}, ${MAX_ITEM_QUANTITY}::int, ${stockOf(variantId)})`;

export const createOrIncrementCartItem = async (cartId: string, variantId: string, quantity: number, exec: Executor = db) => {
    const id = newId();

    return one(await exec
        .insert(cartItems)
        .values({
            id, 
            cartId, 
            variantId, 
            quantity: limited(sql`${quantity}::int`, variantId)
        })
        .onConflictDoUpdate({
            target: [cartItems.cartId, cartItems.variantId],
            set: {quantity: limited(sql`${cartItems.quantity} + ${quantity}::int`, cartItems.variantId)}
        })
        .returning());
}

const cartItemsWith = {variant: {with: {product: true}}} as const;
const cartItemsOrder = [asc(cartItems.createdAt), asc(cartItems.id)];

export const getCartItemsByCartId = async (cartId: string, exec: Executor = db) => {
    return await exec.query.cartItems.findMany({
        where: eq(cartItems.cartId, cartId),
        with: cartItemsWith,
        orderBy: cartItemsOrder
    });
}

export const getCartItemsByUserId = async (userId: string, exec: Executor = db) => {
    return await exec.query.cartItems.findMany({
        where: inArray(
            cartItems.cartId,
            exec.select({id: carts.id}).from(carts).where(eq(carts.userId, userId))
        ),
        with: cartItemsWith,
        orderBy: cartItemsOrder
    });
}

export const getCartItemById = async (id: string, exec: Executor = db) => {
    return await exec.query.cartItems.findFirst({
        where: eq(cartItems.id, id),
        with: cartItemsWith
    });
}

export const updateCartItemQuantity = async (cartId: string, itemId: string, quantity: number, exec: Executor = db) => {
    return first(await exec
        .update(cartItems)
        .set({quantity: limited(sql`${quantity}::int`, cartItems.variantId)})
        .where(and(eq(cartItems.id, itemId), eq(cartItems.cartId, cartId)))
        .returning());
}

export const deleteCartItemById = async (cartId: string, itemId: string, exec: Executor = db) => {
    return first(await exec
        .delete(cartItems)
        .where(and(eq(cartItems.id, itemId), eq(cartItems.cartId, cartId)))
        .returning());
}

export const deleteCartItemsByCartId = async (cartId: string, exec: Executor = db) => {
    return await exec
        .delete(cartItems)
        .where(eq(cartItems.cartId, cartId))
        .returning();
}

export const updateCartItemQuantityOrDelete = async (cartId: string, itemId: string, quantity: number, exec: Executor = db) => {
    if(quantity === 0) {
        return await deleteCartItemById(cartId, itemId, exec);
    }
    else {
        return await updateCartItemQuantity(cartId, itemId, quantity, exec);
    }
}

export const addCartItemAggregate = async (cartId: string, variantId: string, quantity: number) => {
    return await db.transaction(async tx => {
        const {id} = await createOrIncrementCartItem(cartId, variantId, quantity, tx);
        await updateCartUpdatedAt(cartId, tx);

        return await getCartItemById(id, tx);
    });
}