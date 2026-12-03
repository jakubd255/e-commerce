import type { Order } from "@/db/schema/orders";
import { getPaymentMethod } from "@/lib/shop/checkout/payments/registry";

export const awaitsManualPayment = (order: Pick<Order, "status" | "paymentMethodId">) =>
    order.status === "PENDING_PAYMENT"
    && !!order.paymentMethodId
    && getPaymentMethod(order.paymentMethodId)?.provider === "manual";