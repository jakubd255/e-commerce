import { 
    addOrderManualRefund, createOrderAggregate, getOrderById, 
    getOrdersByEmail, getOrdersByUserId, setOrderRefund, 
    TransitionOptions, transitionOrderAggregate
} from "@/db/queries/orders";
import { PlaceOrderData } from "./lines";
import { sendOrderCancelled, sendOrderPaid, sendOrderPlaced, sendOrderShipped } from "@/lib/email";
import { verifyOrderToken } from "./sign";
import { User } from "lucia";
import { OrderStatus } from "./status";
import { OrderExtended } from "@/db/schema/orders";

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

export type CancelReason = "expired" | "cancelled" | "payment_failed";
type ChangeOptions = TransitionOptions & {reason?: CancelReason};

const NOTIFIERS: Partial<Record<OrderStatus, (o: OrderExtended, reason?: CancelReason) => Promise<unknown>>> = {
    PAID: sendOrderPaid,
    SHIPPED: sendOrderShipped,
    CANCELLED: (o, reason) => sendOrderCancelled(o, reason ?? "cancelled")
}

export const changeOrderStatus = async (id: string, to: OrderStatus, {reason, ...opts}: ChangeOptions = {}) => {
    const order = await transitionOrderAggregate(id, to, opts);
    if(!order) return null;

    try {
        await NOTIFIERS[to]?.(order, reason);
    }
    catch(e) {
        console.error("Order notification failed", id, to, e);
    }
    return order;
}

export const cancelOrder = (id: string, reason: CancelReason, opts: Omit<ChangeOptions, "reason"> = {}) =>
    changeOrderStatus(id, "CANCELLED", {...opts, reason});

export const cancelOrderIfExpired = (id: string) =>
    cancelOrder(id, "expired", {expiredOnly: true});

export const markOrderPaid = (id: string, sessionId: string, paymentIntentId: string | null) =>
    changeOrderStatus(id, "PAID", {sessionId, data: paymentIntentId ? {paymentIntentId} : {}});

export const markOrderShipped = (id: string, trackingNumber: string | null) =>
    changeOrderStatus(id, "SHIPPED", {actor: "admin", data: {trackingNumber}});

export const markOrderDelivered = (id: string) =>
    changeOrderStatus(id, "DELIVERED", {actor: "admin"});

export const markOrderReturned = (id: string, restock: boolean) =>
    changeOrderStatus(id, "RETURNED", {actor: "admin", restock});

export const syncStripeRefund = (paymentIntentId: string, amount: number) =>
    setOrderRefund(paymentIntentId, amount);

export const refundOrderManually = (id: string, amount: number, note?: string | null) => {
    if(!Number.isInteger(amount) || amount <= 0) return Promise.resolve(null);

    const date = new Date().toISOString().slice(0, 10);
    const line = `${date}: ${amount}${note?.trim() ? ` (${note.trim()})` : ""}`;
    return addOrderManualRefund(id, amount, line);
}