import PaymentPolling from "@/components/shop/checkout/payment-polling";
import { Button } from "@/components/ui/button";
import { getOrderById } from "@/db/queries/orders";
import { validateRequest } from "@/lib/auth/session";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function CheckoutSuccessPage({searchParams}: {searchParams: Promise<{order_id?: string}>}) {
    const {order_id} = await searchParams;
    if(!order_id) notFound();

    const order = await getOrderById(order_id);
    if(!order) notFound();

    const {user} = await validateRequest();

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
            {user && (
                <div>
                    <Button variant="outline" asChild>
                        <Link href={`/orders/${order.id}`}>
                            View order details
                        </Link>
                    </Button>
                </div>
            )}
        </div>
    );
}