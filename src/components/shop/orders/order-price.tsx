import { Order } from "@/db/schema/orders";
import { formatPrice } from "@/lib/shop/products/format";

interface Props {
    order: Order;
}

export default function OrderPrice({order}: Props) {
    return(
        <div className="flex flex-col gap-1 text-sm w-full sm:w-96">
            <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">
                    Subtotal
                </span>
                <span>
                    {formatPrice(order.subtotal)}
                </span>
            </div>
            <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">
                    Shipping
                </span>
                <span>
                    {formatPrice(order.shippingPrice)}
                </span>
            </div>
            <div className="flex justify-between gap-4 font-bold">
                <span>
                    Total
                </span>
                <span>
                    {formatPrice(order.total)}
                </span>
            </div>
        </div>
    );
}