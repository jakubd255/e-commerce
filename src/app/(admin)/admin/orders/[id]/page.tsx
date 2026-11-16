import OrderDelivery from "@/components/admin/orders/order-delivery";
import OrderPayment from "@/components/admin/orders/order-payment";
import OrderStatusSelect from "@/components/admin/orders/order-status-select";
import Section from "@/components/kit/section";
import OrderAddress from "@/components/shop/orders/order-address";
import OrderItemRow from "@/components/shop/orders/order-item";
import OrderPrice from "@/components/shop/orders/order-price";
import { getOrderById } from "@/db/queries/orders";
import { requireAuth } from "@/lib/auth/session";
import { notFound } from "next/navigation";

interface Props {
    params: Promise<{id: string}>;
}

export default async function OrderAdminPage({params}: Props) {
    await requireAuth("order:read");

    const {id} = await params;
    const order = await getOrderById(id);
    if(!order) notFound();

    return(
        <div className="flex flex-col gap-6 w-full">
            <h1 className="text-2xl font-bold">
                Order #{order.number}
            </h1>
            <Section title="Status">
                <OrderStatusSelect order={order}/>
            </Section>
            <Section title="Items">
                {order.items.map(item => (
                    <OrderItemRow key={item.id} item={item}/>
                ))}
            </Section>
            <Section title="E-mail">
                {order.email}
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
                <OrderDelivery order={order}/>
            </Section>
            <Section title="Payment">
                <OrderPayment order={order}/>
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