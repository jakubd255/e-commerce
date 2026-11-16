import { Order } from "@/db/schema/orders";
import { formatPrice } from "@/lib/shop/products/format";
import { getRefundSummary } from "@/lib/shop/orders/refund";
import { Badge } from "@/components/ui/badge";
import { formatDateTimeShort } from "@/lib/utils/date-format";
import RefundOrderButton from "./refund-order-button";

interface Props {
    order: Order;
}

const STRIPE_DASHBOARD = "https://dashboard.stripe.com";

const stripePaymentUrl = (paymentIntentId: string) =>
    `${STRIPE_DASHBOARD}${process.env.NODE_ENV === "production" ? "" : "/test"}/payments/${paymentIntentId}`;

function Row({label, children}: {label: string; children: React.ReactNode}) {
    return(
        <>
            <span className="text-muted-foreground">
                {label}
            </span>
            <span>
                {children}
            </span>
        </>
    );
}

export default function OrderPayment({order}: Props) {
    const {refunded, remaining, canRefund, refundDue} = getRefundSummary(order);

    return(
        <div className="flex flex-col gap-4">
            <div className="grid gap-1 text-sm sm:grid-cols-[10rem_1fr]">
                <Row label="Payment">
                    {order.paidAt
                        ? <Badge variant="default">Paid</Badge>
                        : <Badge variant="outline">Not paid</Badge>}
                </Row>
                <Row label="Paid at">
                    {order.paidAt ? formatDateTimeShort(order.paidAt) : "-"}
                </Row>
                <Row label="Stripe payment">
                    {order.paymentIntentId ? (
                        <a
                            href={stripePaymentUrl(order.paymentIntentId)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-mono text-primary hover:underline break-all"
                        >
                            {order.paymentIntentId}
                        </a>
                    ) : "-"}
                </Row>
                <Row label="Stripe session">
                    <span className="font-mono break-all">
                        {order.stripeSessionId ?? "-"}
                    </span>
                </Row>
            </div>

            {order.paidAt && (
                <>
                    <div className="grid gap-1 text-sm sm:grid-cols-[10rem_1fr]">
                        <Row label="Paid amount">
                            {formatPrice(order.total)}
                        </Row>
                        <Row label="Refunded (Stripe)">
                            {formatPrice(order.refundedAmount)}
                        </Row>
                        <Row label="Refunded (manual)">
                            {formatPrice(order.manualRefundedAmount)}
                        </Row>
                        <Row label="Refunded total">
                            <span className="font-bold">
                                {formatPrice(refunded)}
                            </span>
                        </Row>
                        <Row label="Left to refund">
                            <span className="font-bold">
                                {formatPrice(remaining)}
                            </span>
                            {refundDue && <Badge variant="destructive" className="ml-2">Refund due</Badge>}
                        </Row>
                    </div>

                    {order.refundNote && (
                        <div className="flex flex-col gap-1">
                            <span className="text-sm text-muted-foreground">Refund notes (internal)</span>
                            <pre className="whitespace-pre-wrap rounded-md border p-2 text-sm font-sans">
                                {order.refundNote}
                            </pre>
                        </div>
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