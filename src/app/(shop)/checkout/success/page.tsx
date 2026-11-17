import Section from "@/components/kit/section";
import PaymentPolling from "@/components/shop/checkout/payment-polling";
import OrderBankTransfer from "@/components/shop/orders/order-bank-transfer";
import { Button } from "@/components/ui/button";
import { validateRequest } from "@/lib/auth/session";
import { getPaymentMethod } from "@/lib/shop/checkout/payments/registry";
import { getOrderForViewer } from "@/lib/shop/orders/service";
import { orderUrl } from "@/lib/shop/orders/sign";
import Link from "next/link";
import { notFound } from "next/navigation";

interface Props {
    searchParams: Promise<{
        order_id?: string;
        token?: string;
    }>;
}

export default async function CheckoutSuccessPage({searchParams}: Props) {
    const {order_id, token} = await searchParams;
    if(!order_id) notFound();

    const {user} = await validateRequest();
    const order = await getOrderForViewer(order_id, {user, token});
    if(!order) notFound();

    const isCod = order.status !== "CANCELLED" && order.paymentMethodId === null;
    const isManualPayment = order.paymentMethodId ? getPaymentMethod(order.paymentMethodId)?.provider === "manual" : false;
    const awaitingManual = order.status === "PENDING_PAYMENT" && isManualPayment;
    const awaitingOnline = order.status === "PENDING_PAYMENT" && !!order.paymentMethodId && !isManualPayment;

    return(
        <div className="flex flex-col gap-3">
            <h1 className="text-4xl font-bold">
                Order #{order.number}
            </h1>

            {order.status === "PLACED" && (
                <p>
                    Your order has been placed. You will pay on delivery.
                </p>
            )}
            {order.status === "PAID" && (
                <p>
                    Thank you! Your payment has been confirmed.
                </p>
            )}
            {awaitingManual && (
                <>
                    <p>
                        Thank you! Your order has been placed. Please make a transfer using the details below.
                        We will process your order once the payment is credited to our account.
                    </p>
                    <Section title="Bank transfer">
                        <OrderBankTransfer order={order}/>
                    </Section>
                </>
            )}
            {awaitingOnline && (
                <PaymentPolling orderId={order.id}/>
            )}
            {order.status === "SHIPPED" && (
                <p>
                    Your order is on its way.
                </p>
            )}
            {order.status === "DELIVERED" && (
                <p>
                    Your order has been delivered.
                </p>
            )}
            {order.status === "CANCELLED" && (
                <p>
                    This order was cancelled. If you did not cancel it, the payment may have failed or expired.
                </p>
            )}
            {order.status === "RETURNED" && (
                <p>
                    This order has been returned.
                </p>
            )}
            <div>
                <Button variant="outline" asChild>
                    <Link href={orderUrl(order.id)}>
                        View order details
                    </Link>
                </Button>
            </div>
        </div>
    );
}