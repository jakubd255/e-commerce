import PaymentPolling from "@/components/shop/checkout/payment-polling";
import { Button } from "@/components/ui/button";
import { validateRequest } from "@/lib/auth/session";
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

    return(
        <div className="flex flex-col gap-3">
            <h1 className="text-4xl font-bold">
                Order #{order.number}
            </h1>

            {order.status === "PAID" && (
                <p>
                    Thank you! Your payment has been confirmed.
                </p>
            )}
            {order.status === "PLACED" && (
                <p>
                    Your order has been placed. You will pay on delivery.
                </p>
            )}
            {order.status === "PENDING_PAYMENT" && (
                <PaymentPolling orderId={order.id}/>
            )}
            {order.status === "CANCELLED" && (
                <p>
                    Payment failed or the order has expired.
                </p>
            )}
            {(order.status === "SHIPPED" || order.status === "DELIVERED") && (
                <p>
                    Your order has already been paid and is on its way.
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