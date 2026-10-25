import { generateIdFromEntropySize } from "lucia";
import db from "..";
import { cartItems, carts, productVariants } from "../schema";
import { and, asc, eq, isNull, SQL, sql } from "drizzle-orm";
import { cookies } from "next/headers";
import { CART_COOKIE, MAX_ITEM_QUANTITY } from "@/lib/shop/cart/constants";

export const getOrCreateUserCart = async (userId: string) => {
    const cart = await db.query.carts.findFirst({
        where: eq(carts.userId, userId), 
        columns: {id: true}
    });
    if(cart) return cart.id;

    const id = generateIdFromEntropySize(10);

    const [res] = await db
        .insert(carts)
        .values({id, userId})
        .onConflictDoNothing({target: carts.userId})
        .returning();
    return res.id;
}

export const getOrCreateGuestCart = async () => {
    const store = await cookies();
    const existing = store.get(CART_COOKIE)?.value;

    if(existing) {
        const cart = await db.query.carts.findFirst({
            where: and(eq(carts.id, existing), isNull(carts.userId)),
            columns: {id: true}
        });
        if(cart) return cart.id;
    }

    const id = generateIdFromEntropySize(20);
    await db.insert(carts).values({id});
    store.set(CART_COOKIE, id, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 30
    });
    return id;
}

export const addCartItem = async (cartId: string, variantId: string, quantity: number) => {
    const id = generateIdFromEntropySize(10);

    await db
        .insert(cartItems)
        .values({id, cartId, variantId, quantity})
        .onConflictDoUpdate({
            target: [cartItems.cartId, cartItems.variantId],
            set: {quantity: sql`least(${cartItems.quantity} + ${quantity}, ${MAX_ITEM_QUANTITY})`}
        });

    await db
        .update(carts)
        .set({updatedAt: new Date()})
        .where(eq(carts.id, cartId));
}

const cartItemsWith = {variant: {with: {product: true}}} as const;

const findItems = (where: SQL | undefined) => db.query.cartItems.findMany({
    where,
    with: cartItemsWith,
    orderBy: [asc(cartItems.createdAt), asc(cartItems.id)]
});

export const getItemsByCartId = (cartId: string) => findItems(eq(cartItems.cartId, cartId));

export const getItemsByUserId = async (userId: string) => {
    const cart = await db.query.carts.findFirst({
        where: eq(carts.userId, userId),
        columns: {id: true},
        with: {items: {with: cartItemsWith, orderBy: [asc(cartItems.createdAt), asc(cartItems.id)]}}
    });
    return cart?.items ?? [];
}

export type BasketItem = Awaited<ReturnType<typeof findItems>>[number];

export const updateItemQuantity = async (itemId: string, quantity: number) => {
    if(quantity === 0) {
        const deleted = await db
            .delete(cartItems)
            .where(eq(cartItems.id, itemId))
            .returning({id: cartItems.id});
        return deleted.length > 0 ? {quantity: 0} : null;
    }

    const stock = sql`(select ${productVariants.stock} from ${productVariants} where ${productVariants.id} = ${cartItems.variantId})`;

    const [updated] = await db
        .update(cartItems)
        .set({quantity: sql`greatest(1, least(${quantity}, ${stock}))`})
        .where(eq(cartItems.id, itemId))
        .returning({quantity: cartItems.quantity});
    return updated;
}

export const deleteItemById = async (id: string) => {
    const res = await db
        .delete(cartItems)
        .where(eq(cartItems.id, id))
        .returning();
    return res.at(0);
}