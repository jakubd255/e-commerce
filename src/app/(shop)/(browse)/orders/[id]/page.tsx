import { notFound } from "next/navigation";
import OrderItemRow from "@/components/shop/orders/order-item";
import Section from "@/components/kit/section";
import OrderAddress from "@/components/shop/orders/order-address";
import OrderPrice from "@/components/shop/orders/order-price";
import { getOrderForViewer } from "@/lib/shop/orders/service";
import { validateRequest } from "@/lib/auth/session";
import { Metadata } from "next";
import OrderBankTransfer from "@/components/shop/orders/order-bank-transfer";
import { STATUS_LABELS, STATUS_VARIANTS } from "@/lib/shop/orders/status";
import { Badge } from "@/components/ui/badge";
import { awaitsManualPayment } from "@/lib/shop/orders/payment";
import OrderDelivery from "@/components/shop/orders/order-delivery";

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
        <div className="flex flex-col gap-10 sm:w-md">
            <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold">
                    Order #{order.number}
                </h1>
                <Badge variant={STATUS_VARIANTS[order.status]}>
                    {STATUS_LABELS[order.status]}
                </Badge>
            </div>
            {order.status === "CANCELLED" && (
                <p className="text-sm text-muted-foreground">
                    This order was cancelled. If you did not cancel it, payment may not have been received in time.
                </p>
            )}
            {awaitsManualPayment(order) && (
                <Section title="Bank transfer">
                    <OrderBankTransfer order={order}/>
                </Section>
            )}
            <Section title="Items">
                {order.items.map(item => (
                    <OrderItemRow key={item.id} item={item}/>
                ))}
            </Section>
            <Section title="Address">
                <div className="grid gap-6 sm:grid-cols-2">
                    <OrderAddress
                        title={order.pickupPoint ? "Recipient address" : "Shipping address"}
                        address={order.shippingAddress}
                    />
                    <OrderAddress 
                        title="Billing address" 
                        address={order.billingAddress}
                    />
                </div>
            </Section>
            <Section title="Delivery">
                <OrderDelivery order={order}/>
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