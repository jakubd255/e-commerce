import updateOrderStatusAction from "@/actions/orders/update-order-status";
import ActionDialog from "@/components/kit/action-dialog";
import { useDialogControl } from "@/components/kit/dialog-launcher";
import { Order } from "@/db/schema/orders";
import { useFormAction } from "@/lib/hooks/use-form-action";
import { OrderStatus, STATUS_LABELS } from "@/lib/shop/orders/status";

const getStatusWarning = (current: OrderStatus, next: OrderStatus) => {
    switch(next) {
        case "CANCELLED":
            return {
                title: "Cancel order",
                description: current === "PENDING_PAYMENT"
                    ? "The order will be cancelled and stock will be restored."
                    : "The order will be cancelled and stock will be restored. The customer has already paid for this order."
            };
        case "SHIPPED":
            return {
                title: "Mark as shipped",
                description: "The customer will receive a shipping notification email."
            };
        case "PAID":
            return {
                title: "Mark as paid",
                description: "The customer will receive a payment confirmation email."
            };
        default:
            return {
                title: "Update order status",
                description: `You are about to change the order status from ${STATUS_LABELS[current]} to ${STATUS_LABELS[next]}.`
            };
    }
}

interface Props {
    order: Order;
    status: OrderStatus;
}

export default function UpdateOrderStatusDialog({order, status}: Props) {
    const {close} = useDialogControl();
    const [_, action, pending] = useFormAction(updateOrderStatusAction.bind(null, order.id, status), {onSuccess: close});
    const warning = getStatusWarning(order.status, status);

    return(
        <ActionDialog
            title={warning.title}
            description={warning.description}
            action={action}
            pending={pending}
        />
    );
}