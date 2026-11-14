import { and, eq, lte, SQL, sql, asc, inArray, desc } from "drizzle-orm";
import db from "..";
import { OrderCreate, orders, OrderUpdate } from "../schema/orders";
import { Executor, first, newId, one, pageOf } from "../utils/helpers";
import { productVariants } from "../schema";
import { createOrderItem, getOrderItemsByOrderId } from "./order-items";
import { buildOrderData, buildOrderLines, buildRestockLines, PlaceOrderData, toOrderItemData } from "@/lib/shop/orders/lines";
import { deleteCartItemsByCartId, getCartItemsByCartId } from "./cart-items";
import { restockVariant } from "./variants";
import { Actor, allowedFrom, OrderStatus, TRANSITIONS } from "@/lib/shop/orders/status";
import { parseOrderParams } from "@/app/(admin)/admin/orders/params";
import { buildOrdersSearchWhere, getOrdersOrderBy } from "../filters/orders";
import { countTableRows } from "../filters/generic";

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
        with: {items: true},
        orderBy: desc(orders.createdAt)
    });
}

export const getOrdersByEmail = async (email: string, exec: Executor = db) => {
    return await exec.query.orders.findMany({
        where: eq(orders.email, email),
        with: {items: true},
        orderBy: desc(orders.createdAt)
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

const PATCHES: Partial<Record<OrderStatus, () => {paidAt?: Date}>> = {
    PAID: () => ({paidAt: new Date()})
}

export type TransitionOptions = {
    actor?: Actor;
    sessionId?: string;
    expiredOnly?: boolean;
}

export type CancelOptions = {
    sessionId?: string;
    expiredOnly?: boolean;
}

export const transitionOrderAggregate = async (id: string, to: OrderStatus, {actor = "system", sessionId, expiredOnly}: TransitionOptions = {}) => {
    const rule = TRANSITIONS[to];
    const from = allowedFrom(to, actor);
    if(!rule || from.length === 0) return null;

    return await db.transaction(async tx => {
        const conditions: SQL[] = [eq(orders.id, id), inArray(orders.status, [...from])];
        if(sessionId) conditions.push(eq(orders.stripeSessionId, sessionId));
        if(expiredOnly) conditions.push(lte(orders.expiresAt, sql`now()`));

        const updated = first(await tx
            .update(orders)
            .set({status: to, ...PATCHES[to]?.()})
            .where(and(...conditions))
            .returning({id: orders.id}));
        if(!updated) return null;

        if(rule.restock) {
            const items = await getOrderItemsByOrderId(id, tx);
            for(const {variantId, quantity} of buildRestockLines(items)) {
                await restockVariant(variantId, quantity, tx);
            }
        }

        return (await getOrderById(id, tx)) ?? null;
    });
}

export const getOrdersAdmin = async (params: ReturnType<typeof parseOrderParams>) => {
    const where = buildOrdersSearchWhere(params);

    const [rows, total] = await Promise.all([
        db.query.orders.findMany({
            where,
            ...pageOf(params),
            orderBy: getOrdersOrderBy(params.sortField, params.sortOrder),
        }),
        countTableRows(db, orders, where)
    ]);
    return {rows, total};
}