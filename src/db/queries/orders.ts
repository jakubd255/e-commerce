import { and, eq, lte, SQL, sql, asc, inArray, desc, isNotNull, count } from "drizzle-orm";
import db from "..";
import { Order, OrderCreate, orders, OrderUpdate } from "../schema/orders";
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

export const countOrdersByStatus = async (exec: Executor = db) => {
    const rows = await exec
        .select({status: orders.status, total: count()})
        .from(orders)
        .groupBy(orders.status);

    return Object.fromEntries(rows.map(r => [r.status, r.total])) as Partial<Record<OrderStatus, number>>;
}

export const updateOrder = async (data: OrderUpdate, id: string, exec: Executor = db) => {
    return first(await exec
        .update(orders)
        .set({...data})
        .where(eq(orders.id, id))
        .returning());
}

export type OrderPatch = Partial<Pick<Order, "paymentIntentId" | "trackingNumber">>;

export type TransitionOptions = {
    actor?: Actor;
    sessionId?: string;
    expiredOnly?: boolean;
    restock?: boolean;
    data?: OrderPatch;
}

export const transitionOrderAggregate = async (
    id: string,
    to: OrderStatus,
    {actor = "system", sessionId, expiredOnly, restock, data}: TransitionOptions = {}
) => {
    const rule = TRANSITIONS[to];
    const from = allowedFrom(to, actor);
    if(!rule || from.length === 0) return null;

    const doRestock = rule.restock === "always" || (rule.restock === "choice" && restock === true);
    const now = new Date();

    return await db.transaction(async tx => {
        const conditions: SQL[] = [eq(orders.id, id), inArray(orders.status, [...from])];
        if(sessionId) conditions.push(eq(orders.stripeSessionId, sessionId));
        if(expiredOnly) conditions.push(lte(orders.expiresAt, sql`now()`));

        const updated = first(await tx
            .update(orders)
            .set({
                status: to,
                paidAt: rule.stamp === "paidAt" ? now : undefined,
                shippedAt: rule.stamp === "shippedAt" ? now : undefined,
                ...data
            })
            .where(and(...conditions))
            .returning({id: orders.id}));
        if(!updated) return null;

        if(doRestock) {
            const items = await getOrderItemsByOrderId(id, tx);
            for(const {variantId, quantity} of buildRestockLines(items)) {
                await restockVariant(variantId, quantity, tx);
            }
        }

        return (await getOrderById(id, tx)) ?? null;
    });
}

export const setOrderRefund = async (paymentIntentId: string, amount: number, exec: Executor = db) => {
    return first(await exec
        .update(orders)
        .set({refundedAmount: amount})
        .where(eq(orders.paymentIntentId, paymentIntentId))
        .returning());
}

export const addOrderManualRefund = async (id: string, amount: number, noteLine?: string, exec: Executor = db) => {
    return first(await exec
        .update(orders)
        .set({
            manualRefundedAmount: sql`${orders.manualRefundedAmount} + ${amount}`,
            ...(noteLine ? {refundNote: sql`concat_ws(E'\n', ${orders.refundNote}, ${noteLine})`} : {})
        })
        .where(and(
            eq(orders.id, id),
            isNotNull(orders.paidAt),
            sql`${orders.refundedAmount} + ${orders.manualRefundedAmount} + ${amount} <= ${orders.total}`
        ))
        .returning());
}