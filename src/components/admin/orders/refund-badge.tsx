import { Badge } from "@/components/ui/badge";
import { Order } from "@/db/schema/orders";
import { getRefundSummary } from "@/lib/shop/orders/refund";
import { formatPrice } from "@/lib/shop/products/format";

export default function RefundBadge({order}: {order: Order}) {
    const {refunded, refundDue} = getRefundSummary(order);

    if(refundDue) {
        return(
            <Badge variant="destructive">
                Refund due
            </Badge>
        );
    }
    if(refunded === 0) {
        return <span className="text-muted-foreground">-</span>;
    }
    
    return(
        <Badge variant="secondary">
            {refunded >= order.total ? "Refunded" : `${formatPrice(refunded)} / ${formatPrice(order.total)}`}
        </Badge>
    );
}