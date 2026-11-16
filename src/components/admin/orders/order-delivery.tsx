import { Order } from "@/db/schema/orders";
import { formatDateTimeShort } from "@/lib/utils/date-format";

interface Props {
    order: Order;
}

export default function OrderDelivery({order}: Props) {
    return(
        <div className="grid gap-1 text-sm sm:grid-cols-[10rem_1fr]">
            <span className="text-muted-foreground">
                Method
            </span>
            <span>
                {order.shippingMethodName}
            </span>
            <span className="text-muted-foreground">
                Shipped at
            </span>
            <span>
                {order.shippedAt ? formatDateTimeShort(order.shippedAt) : "-"}
            </span>
            {order.trackingNumber && (
                <>
                    <span className="text-muted-foreground">
                        Tracking number
                    </span>
                    <span>
                        {order.trackingNumber}
                    </span>
                </>
            )}
        </div>
    );
}