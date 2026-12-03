import { eq } from "drizzle-orm";
import db from "..";
import { OrderItemCreate, orderItems, OrderItemUpdate } from "../schema/order-items";
import { Executor, first, newId, one } from "../utils/helpers";

export const createOrderItem = async (data: OrderItemCreate, exec: Executor = db) => {
    const id = newId();

    return one(await exec
        .insert(orderItems)
        .values({id, ...data})
        .returning());
}

export const getOrderItemsByOrderId = async (orderId: string, exec: Executor = db) => {
    return exec.query.orderItems.findMany({
        where: eq(orderItems.orderId, orderId),
        with: {
            variant: true
        }
    })
}

export const updateOrderItem = async (data: OrderItemUpdate, id: string, exec: Executor = db) => {
    return first(await exec
        .update(orderItems)
        .set({...data})
        .where(eq(orderItems.id, id))
        .returning());
}