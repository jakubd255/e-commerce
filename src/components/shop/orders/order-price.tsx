import { Order } from "@/db/schema/orders";
import { formatPrice } from "@/lib/shop/products/format";

interface Props {
    order: Order;
}

export default function OrderPrice({order}: Props) {
    return(
        <div className="flex flex-col gap-1 w-full sm:w-64">
            <div className="flex justify-between">
                <span>
                    Subtotal
                </span>
                <span>
                    {formatPrice(order.subtotal)}
                </span>
            </div>
            <div className="flex justify-between">
                <span>
                    Shipping
                </span>
                <span>
                    {formatPrice(order.shippingPrice)}
                </span>
            </div>
            <div className="flex justify-between font-bold">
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