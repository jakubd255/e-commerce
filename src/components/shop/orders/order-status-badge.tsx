import { Badge } from "@/components/ui/badge";
import { OrderStatus, STATUS_LABELS, STATUS_VARIANTS } from "@/lib/shop/orders/status";

interface Props {
    status: OrderStatus;
}

export default function OrderStatusBadge({status}: Props) {
    return(
        <Badge variant={STATUS_VARIANTS[status]}>
            {STATUS_LABELS[status]}
        </Badge>
    );
}