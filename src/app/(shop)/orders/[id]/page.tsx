import { notFound } from "next/navigation";
import OrderItemRow from "@/components/shop/orders/order-item";
import Section from "@/components/kit/section";
import OrderAddress from "@/components/shop/orders/order-address";
import OrderPrice from "@/components/shop/orders/order-price";
import { getOrderForViewer } from "@/lib/shop/orders/service";
import { validateRequest } from "@/lib/auth/session";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Order"
}

interface Props {
    params: Promise<{id: string}>;
    searchParams: Promise<{token?: string}>;
}

export default async function OrderPage({params, searchParams}: Props) {
    const {id} = await params;
    const {token} = await searchParams;
    const {user} = await validateRequest();
    
    const order = await getOrderForViewer(id, {user, token});
    if(!order) notFound();

    return(
        <div className="flex flex-col gap-6">
            <h1 className="text-2xl font-bold">
                Order #{order.number}
            </h1>
            {order.status === "CANCELLED" && (
                <p className="text-sm text-muted-foreground">
                    This order was cancelled because payment was not received in time.
                </p>
            )}
            <Section title="Items">
                {order.items.map(item => (
                    <OrderItemRow key={item.id} item={item}/>
                ))}
            </Section>
            <Section title="Address">
                <div className="grid gap-6 sm:grid-cols-2">
                    <OrderAddress
                        title="Shipping address"
                        address={order.shippingAddress}
                    />
                    <OrderAddress
                        title="Billing address"
                        address={order.billingAddress}
                    />
                </div>
            </Section>
            <Section title="Delivery">
                <span className="text-sm">
                    Shipping method: {order.shippingMethodName}
                </span>
                {order.trackingNumber && (
                    <span className="text-sm">
                        Tracking number: {order.trackingNumber}
                    </span>
                )}
            </Section>
            {order.notes && (
                <Section title="Notes">
                    <p className="text-sm">
                        {order.notes}
                    </p>
                </Section>
            )}
            <Section title="Price">
                <OrderPrice order={order}/>
            </Section>
        </div>
    );
}