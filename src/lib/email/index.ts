import { OrderExtended } from "@/db/schema/orders";
import { absoluteUrl, orderUrl } from "../shop/orders/sign";
import { formatPrice } from "../shop/products/format";
import { CancelReason } from "../shop/orders/service";

export const sendVerificationToken = async (email: string, token: string) => {
    console.log(`[EMAIL][VERIFY] ${email} -> ${token}`);
}

export const sendResetPasswordToken = async (email: string, token: string) => {
    console.log(`[EMAIL][RESET] ${email} -> ${token}`);
}

const orderLink = (orderId: string) => absoluteUrl(orderUrl(orderId));

const summary = (order: OrderExtended) =>
    `#${order.number}, ${order.items.length} items, ${formatPrice(order.total)}`;

export const sendOrderPlaced = async (order: OrderExtended) => {
    console.log(`[EMAIL][ORDER_PLACED] ${order.email} -> ${summary(order)} | ${orderLink(order.id)}`);
}

export const sendOrderPaid = async (order: OrderExtended) => {
    console.log(`[EMAIL][ORDER_PAID] ${order.email} -> ${summary(order)} | ${orderLink(order.id)}`);
}

export const sendOrderShipped = async (order: OrderExtended) => {
    console.log(`[EMAIL][ORDER_SHIPPED] ${order.email} -> #${order.number} via ${order.shippingMethodName} | ${orderLink(order.id)}`);
}

export const sendOrderCancelled = async (order: OrderExtended, reason: CancelReason) => {
    console.log(`[EMAIL][ORDER_CANCELLED] ${order.email} -> #${order.number} (${reason}) | ${orderLink(order.id)}`);
}