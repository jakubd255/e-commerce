import { DetailList, DetailRow } from "@/components/kit/detail-list";
import { Order } from "@/db/schema/orders";
import { formatPrice } from "@/lib/shop/products/format";

export default function OrderPrice({order}: {order: Order}) {
    return(
        <DetailList className="sm:w-full">
            <DetailRow label="Subtotal">
                {formatPrice(order.subtotal)}
            </DetailRow>
            <DetailRow label="Shipping">
                {formatPrice(order.shippingPrice)}
            </DetailRow>
            <DetailRow label="Total" bold>
                {formatPrice(order.total)}
            </DetailRow>
        </DetailList>
    );
}