import OrderCard from "@/components/shop/orders/order-card";
import { requireAuth } from "@/lib/auth/session";
import { getUserOrders } from "@/lib/shop/orders/service";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "My orders"
}

export default async function MyOrdersPage() {
    const {user} = await requireAuth();
    const orders = await getUserOrders(user.id);

    return(
        <div className="flex flex-col gap-3 items-center w-full">
            <h1 className="text-4xl font-bold w-full text-left">
                My orders
            </h1>
            {orders.length === 0 ? (
                <div className="flex flex-col items-start gap-2">
                    <p className="text-muted-foreground">
                        You haven't placed any orders yet.
                    </p>
                    <Link href="/" className="font-bold text-primary hover:underline">
                        Browse products
                    </Link>
                </div>
            ) : (
                <div className="flex flex-col gap-3 w-full">
                    {orders.map(order => (
                        <OrderCard order={order} key={order.id} />
                    ))}
                </div>
            )}
        </div>
    );
}