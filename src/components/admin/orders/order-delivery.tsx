import PickupPointSummary from "@/components/shop/checkout/pickup-point-summary";
import { Order } from "@/db/schema/orders";
import { formatDateTimeShort } from "@/lib/utils/date-format";
import Link from "next/link";

interface Props {
    order: Order;
}

export default function OrderDelivery({order}: Props) {
    //const trackingUrl = order.trackingNumber ? getTrackingUrl(order.shippingMethodId, order.trackingNumber) : null;
    const trackingUrl = null;

    return(
        <div className="flex flex-col gap-1 text-sm w-full sm:w-96">
            <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">
                    Method
                </span>
                <span>
                    {order.shippingMethodName}
                </span>
            </div>
            {order.shippedAt && (
                <div className="flex justify-between gap-4">
                    <span className="text-muted-foreground">
                        Shipped at
                    </span>
                    <span>
                        {formatDateTimeShort(order.shippedAt)}
                    </span>
                </div>
            )}
            {order.pickupPoint && (
                <div className="flex justify-between gap-4">
                    <span className="text-muted-foreground">
                        Pickup point
                    </span>
                    <div className="text-right">
                        <PickupPointSummary point={order.pickupPoint}/>
                    </div>
                </div>
            )}
            {order.trackingNumber && (
                <div className="flex justify-between gap-4">
                    <span className="text-muted-foreground">
                        Tracking number
                    </span>
                    {trackingUrl ? (
                        <Link 
                            href={trackingUrl} 
                            target="_blank"
                            className="text-primary hover:underline break-all text-right"
                        >
                            {order.trackingNumber}
                        </Link>
                    ) : (
                        <span className="break-all text-right">
                            {order.trackingNumber}
                        </span>
                    )}
                </div>
            )}
        </div>
    );
}