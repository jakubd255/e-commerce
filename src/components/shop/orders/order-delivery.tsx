import { DetailList, DetailRow } from "@/components/kit/detail-list";
import { Order } from "@/db/schema/orders";
import { getTrackingUrl } from "@/lib/shop/checkout/shipping/registry";
import { formatDateTimeShort } from "@/lib/utils/date-format";
import Link from "next/link";

export default function OrderDelivery({order}: {order: Order}) {
    const trackingUrl = getTrackingUrl(order.shippingMethodId, order.trackingNumber);
    const point = order.pickupPoint;

    return(
        <DetailList className="sm:w-full max-w-md">
            <DetailRow label="Method">
                {order.shippingMethodName}
            </DetailRow>
            {point && (
                <DetailRow label="Pickup point">
                    <span className="flex flex-col">
                        <span>
                            {point.name}
                        </span>
                        <span className="text-muted-foreground">
                            {point.street}
                        </span>
                        <span className="text-muted-foreground">
                            {point.postalCode} {point.city}
                        </span>
                        {point.hours && (
                            <span className="text-muted-foreground">
                                {point.hours}
                            </span>
                        )}
                    </span>
                </DetailRow>
            )}
            {order.shippedAt && (
                <DetailRow label="Shipped at">
                    {formatDateTimeShort(order.shippedAt)}
                </DetailRow>
            )}
            {order.trackingNumber && (
                <DetailRow label="Tracking number">
                    {trackingUrl ? (
                        <Link
                            href={trackingUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-primary hover:underline"
                        >
                            {order.trackingNumber}
                        </Link>
                    ) : order.trackingNumber}
                </DetailRow>
            )}
        </DetailList>
    );
}