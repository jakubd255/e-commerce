import { 
    CancelOptions, cancelOrderAggregate, createOrderAggregate, 
    getOrderById, getOrdersByEmail, getOrdersByUserId, 
    markOrderPaid as markOrderPaidQuery, updateOrder 
} from "@/db/queries/orders"
import { PlaceOrderData } from "./lines"
import { sendOrderCancelled, sendOrderPaid, sendOrderPlaced, sendOrderShipped } from "@/lib/email";
import { verifyOrderToken } from "./sign";
import { User } from "lucia";

export const placeOrder = async (data: PlaceOrderData, cartId: string) => {
    const order = await createOrderAggregate(data, cartId);
    await sendOrderPlaced(order);
    return order;
}

export const getOrderForViewer = async (id: string, {user, token}: {user: User | null; token?: string}) => {
    const order = await getOrderById(id);
    if(!order) return null;

    const isOwner = !!user && order.userId === user.id;
    const hasPermission = user?.role === "ADMIN";
    const hasValidToken = !!token && verifyOrderToken(order.id, token);

    return isOwner || hasPermission || hasValidToken ? order : null;
}

export const getUserOrders = async (userId: string) => {
    return await getOrdersByUserId(userId);
}

export const getGuestOrders = async (email: string) => {
    return await getOrdersByEmail(email);
}

export const markOrderPaid = async (id: string) => {
    const updated = await markOrderPaidQuery(id);
    if(!updated) return null;

    const order = await getOrderById(id);
    if(!order) return null;

    await sendOrderPaid(order);
    return updated;
}

export const markOrderShipped = async (id: string) => {
    const order = await getOrderById(id);
    if(!order || order.status !== "PAID") return null;

    const updated = await updateOrder({status: "SHIPPED"}, id);
    if(!updated) return null;

    await sendOrderShipped({...order, ...updated});
    return updated;
}

export const markOrderDelivered = async (id: string) => {
    const order = await getOrderById(id);
    if(!order || order.status !== "SHIPPED") return null;

    return await updateOrder({status: "DELIVERED"}, id) ?? null;
}

export const cancelOrder = async (id: string, opts: CancelOptions = {}, reason: "expired" | "cancelled" = "cancelled") => {
    const cancelled = await cancelOrderAggregate(id, opts);
    if(!cancelled) return null;

    const order = await getOrderById(id);
    if(!order) return null;

    await sendOrderCancelled(order, reason);
    return cancelled;
}

export const cancelOrderIfExpired = async (id: string) => {
    return await cancelOrder(id, {expiredOnly: true}, "expired");
}