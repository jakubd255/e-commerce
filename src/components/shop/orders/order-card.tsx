import { OrderExtended } from "@/db/schema/orders";
import { formatPrice } from "@/lib/shop/products/format";
import { formatDate } from "@/lib/utils/date-format";
import Link from "next/link";
import OrderStatusBadge from "./order-status-badge";

interface Props {
    order: OrderExtended;
}

export default function OrderCard({order}: Props) {
    const itemsCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

    return(
        <Link
            href={`/orders/${order.id}`}
            className="flex flex-col gap-3 rounded-md border p-4 transition-colors hover:border-primary"
        >
            <div className="flex items-center justify-between gap-2">
                <span className="font-bold">
                    Order #{order.number}
                </span>
                <OrderStatusBadge status={order.status}/>
            </div>
            <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                    {formatDate(order.createdAt)} · {itemsCount} {itemsCount === 1 ? "item" : "items"}
                </span>
                <span className="font-bold">
                    {formatPrice(order.total)}
                </span>
            </div>
        </Link>
    );
}