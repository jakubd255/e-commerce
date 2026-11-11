import { and, eq, lte, SQL, sql, asc } from "drizzle-orm";
import db from "..";
import { OrderCreate, orders, OrderUpdate } from "../schema/orders";
import { Executor, first, newId, one } from "../utils/helpers";
import { productVariants } from "../schema";
import { createOrderItem, getOrderItemsByOrderId } from "./order-items";
import { buildOrderData, buildOrderLines, buildRestockLines, PlaceOrderData, toOrderItemData } from "@/lib/shop/orders/lines";
import { deleteCartItemsByCartId, getCartItemsByCartId } from "./cart-items";
import { restockVariant } from "./variants";

export const createOrder = async (data: OrderCreate, exec: Executor = db) => {
    const id = newId();

    return one(await exec
        .insert(orders)
        .values({id, ...data})
        .returning());
}

export const createOrderAggregate = async (data: PlaceOrderData, cartId: string) => {
    return await db.transaction(async tx => {
        const items = await getCartItemsByCartId(cartId, tx);
        const lines = buildOrderLines(items);
        
        for(const {variant, quantity} of lines) {
            await tx
                .update(productVariants)
                .set({stock: sql`${productVariants.stock} - ${quantity}`})
                .where(eq(productVariants.id, variant.id));
        }

        const orderData = buildOrderData(data, cartId, lines);
        const order = await createOrder(orderData, tx);

        const orderItems = [];
        for(const line of lines) {
            const itemData = toOrderItemData(order.id, line);
            orderItems.push(await createOrderItem(itemData, tx));
        }

        await deleteCartItemsByCartId(cartId, tx);

        return {...order, items: orderItems};
    });
}

export const getOrderById = async (id: string, exec: Executor = db) => {
    return await exec.query.orders.findFirst({
        where: eq(orders.id, id),
        with: {items: true}
    });
}

export const getOrdersByUserId = async (userId: string, exec: Executor = db) => {
    return await exec.query.orders.findMany({
        where: eq(orders.userId, userId),
        with: {items: true}
    });
}

export const getOrdersByEmail = async (email: string, exec: Executor = db) => {
    return await exec.query.orders.findMany({
        where: eq(orders.email, email),
        with: {items: true}
    });
}

export const getExpiredPendingOrderIds = async (limit: number, exec: Executor = db) => {
    const rows = await exec
        .select({id: orders.id})
        .from(orders)
        .where(and(
            eq(orders.status, "PENDING_PAYMENT"), 
            lte(orders.expiresAt, sql`now()`)
        ))
        .orderBy(asc(orders.expiresAt))
        .limit(limit);

    return rows.map(r => r.id);
}

export const updateOrder = async (data: OrderUpdate, id: string, exec: Executor = db) => {
    return first(await exec
        .update(orders)
        .set({...data})
        .where(eq(orders.id, id))
        .returning());
}

export type CancelOptions = {
    sessionId?: string;
    expiredOnly?: boolean;
}

export const cancelPendingOrder = async (id: string, {sessionId, expiredOnly}: CancelOptions = {}, exec: Executor = db) => {
    const conditions: SQL[] = [eq(orders.id, id), eq(orders.status, "PENDING_PAYMENT")];

    if(sessionId) conditions.push(eq(orders.stripeSessionId, sessionId));
    if(expiredOnly) conditions.push(lte(orders.expiresAt, sql`now()`));
    
    return first(await exec
        .update(orders)
        .set({status: "CANCELLED"})
        .where(and(
            eq(orders.id, id), 
            eq(orders.status, "PENDING_PAYMENT"),
            ...conditions
        ))
        .returning());
}

export const markOrderPaid = async (id: string, exec: Executor = db) => {
    return first(await exec
        .update(orders)
        .set({
            status: "PAID",
            paidAt: new Date()
        })
        .where(and(
            eq(orders.id, id), 
            eq(orders.status, "PENDING_PAYMENT")
        ))
        .returning());
}

export const cancelOrderAggregate = async (id: string, opts: CancelOptions = {}) => {
    return await db.transaction(async tx => {
        const order = await cancelPendingOrder(id, opts, tx);
        if(!order) return null;

        const items = await getOrderItemsByOrderId(order.id, tx);
        for(const {variantId, quantity} of buildRestockLines(items)) {
            await restockVariant(variantId, quantity, tx);
        }

        return order;
    });
}