import { Order } from "@/db/schema/orders";
import { OrderStatus } from "./status";

const REFUND_STATUSES: readonly OrderStatus[] = ["CANCELLED", "RETURNED"];

export const getRefundSummary = (o: Pick<Order, "status" | "total" | "paidAt" | "refundedAmount" | "manualRefundedAmount">) => {
    const refunded = o.refundedAmount + o.manualRefundedAmount;
    const remaining = Math.max(o.total - refunded, 0);
    const isPaid = !!o.paidAt;

    return {
        refunded,
        remaining,
        canRefund: isPaid && remaining > 0,
        refundDue: isPaid && remaining > 0 && REFUND_STATUSES.includes(o.status)
    }
}