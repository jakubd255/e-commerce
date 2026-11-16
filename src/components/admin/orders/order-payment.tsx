import { Order } from "@/db/schema/orders";
import { formatPrice } from "@/lib/shop/products/format";
import { getRefundSummary } from "@/lib/shop/orders/refund";
import { Badge } from "@/components/ui/badge";
import { formatDateTimeShort } from "@/lib/utils/date-format";
import RefundOrderButton from "./refund-order-button";
import Link from "next/link";

const STRIPE_DASHBOARD = "https://dashboard.stripe.com";

const stripePaymentUrl = (paymentIntentId: string) =>
    `${STRIPE_DASHBOARD}${process.env.NODE_ENV === "production" ? "" : "/test"}/payments/${paymentIntentId}`;

interface Props {
    order: Order;
}

export default function OrderPayment({order}: Props) {
    const {refunded, remaining, canRefund, refundDue} = getRefundSummary(order);

    return(
        <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1 text-sm w-full sm:w-96">
                <div className="flex justify-between gap-4">
                    <span className="text-muted-foreground">
                        Payment
                    </span>
                    <Badge variant={order.paidAt ? "default" : "outline"}>
                        {order.paidAt ? "Paid" : "Not paid"}
                    </Badge>
                </div>
                {order.paidAt && (
                    <div className="flex justify-between gap-4">
                        <span className="text-muted-foreground">
                            Paid at
                        </span>
                        <span>
                            {formatDateTimeShort(order.paidAt)}
                        </span>
                    </div>
                )}
                {order.paymentIntentId && (
                    <div className="flex justify-between gap-4">
                        <span className="text-muted-foreground">
                            Stripe payment
                        </span>
                        <Link
                            href={stripePaymentUrl(order.paymentIntentId)}
                            target="_blank"
                            className="font-mono text-primary hover:underline break-all text-right"
                        >
                            {order.paymentIntentId}
                        </Link>
                    </div>
                )}
                {order.stripeSessionId && (
                    <div className="flex justify-between gap-4">
                        <span className="text-muted-foreground">
                            Stripe session
                        </span>
                        <span className="font-mono break-all text-right">
                            {order.stripeSessionId}
                        </span>
                    </div>
                )}
            </div>
            {order.paidAt && (
                <>
                    <div className="flex flex-col gap-1 text-sm w-full sm:w-96">
                        <div className="flex justify-between gap-4">
                            <span className="text-muted-foreground">
                                Refunded (Stripe)
                            </span>
                            <span>
                                {formatPrice(order.refundedAmount)}
                            </span>
                        </div>
                        <div className="flex justify-between gap-4">
                            <span className="text-muted-foreground">
                                Refunded (manual)
                            </span>
                            <span>
                                {formatPrice(order.manualRefundedAmount)}
                            </span>
                        </div>
                        <div className="flex justify-between gap-4">
                            <span className="text-muted-foreground">
                                Refunded total
                            </span>
                            <span>
                                {formatPrice(refunded)}
                            </span>
                        </div>
                        <div className="flex justify-between gap-4 font-bold">
                            <span>
                                Left to refund
                            </span>
                            <span>
                                {refundDue && <Badge variant="destructive" className="mr-2">Refund due</Badge>}
                                {formatPrice(remaining)}
                            </span>
                        </div>
                    </div>
                    {order.refundNote && (
                        <p className="whitespace-pre-wrap rounded-md border p-2 text-sm w-full sm:w-96">
                            {order.refundNote}
                        </p>
                    )}
                    {refundDue && order.paymentIntentId && (
                        <p className="text-sm text-muted-foreground">
                            Refund the payment in Stripe (link above). The store updates the amount automatically.
                        </p>
                    )}
                    {canRefund && (
                        <div>
                            <RefundOrderButton order={order}/>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}