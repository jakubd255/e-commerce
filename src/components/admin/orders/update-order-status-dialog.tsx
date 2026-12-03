import updateOrderStatusAction from "@/actions/orders/update-order-status";
import ActionDialog from "@/components/kit/action-dialog";
import { useDialogControl } from "@/components/kit/dialog-launcher";
import { CheckboxField, TextField } from "@/components/kit/form/fields";
import { Order } from "@/db/schema/orders";
import { useFormAction } from "@/lib/hooks/use-form-action";
import { useFormValues } from "@/lib/hooks/use-form-values";
import { OrderStatus, STATUS_LABELS } from "@/lib/shop/orders/status";

const getWarning = (order: Order, next: OrderStatus) => {
    const paid = !!order.paidAt;

    switch(next) {
        case "CANCELLED":
            return {
                title: "Cancel order",
                description: paid
                    ? "The order will be cancelled, stock will be restored and the customer will be notified. The customer has already paid, so you must refund the payment yourself."
                    : "The order will be cancelled, stock will be restored and the customer will be notified."
            }
        case "SHIPPED":
            return {
                title: "Mark as shipped",
                description: "The customer will receive a shipping notification email."
            }
        case "RETURNED":
            return {
                title: "Mark as returned",
                description: "Use this when the goods are back with you. If the customer paid, you must refund the payment yourself."
            }
        case "PAID":
            return {
                title: "Mark as paid",
                description: "The customer will receive a payment confirmation email."
            }
        default:
            return {
                title: "Update order status",
                description: `You are about to change the order status from ${STATUS_LABELS[order.status]} to ${STATUS_LABELS[next]}.`
            }
    }
}

interface Props {
    order: Order;
    status: OrderStatus;
}

export default function UpdateOrderStatusDialog({order, status}: Props) {
    const {close} = useDialogControl();
    const [_, action, pending] = useFormAction(updateOrderStatusAction, {onSuccess: close});
    const {bind} = useFormValues({trackingNumber: "", restock: "true"});
    const warning = getWarning(order, status);

    return(
        <ActionDialog
            title={warning.title}
            description={warning.description}
            action={action}
            pending={pending}
        >
            <input type="hidden" name="id" value={order.id} hidden/>
            <input type="hidden" name="status" value={status} hidden/>
            {status === "SHIPPED" /*&& methodHasTracking(order.shippingMethodId)*/ && (
                <TextField label="Tracking number" {...bind("trackingNumber")}/>
            )}
            {status === "RETURNED" && (
                <CheckboxField label="Restore stock" {...bind("restock")}/>
            )}
        </ActionDialog>
    );
}