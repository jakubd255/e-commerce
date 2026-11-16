"use client";

import refundOrderAction from "@/actions/orders/refund-order";
import ActionDialog from "@/components/kit/action-dialog";
import { useDialogControl } from "@/components/kit/dialog-launcher";
import { TextField } from "@/components/kit/form/fields";
import { Order } from "@/db/schema/orders";
import { useFormAction } from "@/lib/hooks/use-form-action";
import { useFormValues } from "@/lib/hooks/use-form-values";
import { getRefundSummary } from "@/lib/shop/orders/refund";
import { formatPrice } from "@/lib/shop/products/format";

export default function RefundOrderDialog({order}: {order: Order}) {
    const {close} = useDialogControl();
    const [_, action, pending] = useFormAction(refundOrderAction, {onSuccess: close});
    const {remaining, refunded} = getRefundSummary(order);
    const {bind} = useFormValues({amount: (remaining / 100).toFixed(2), note: ""});

    return(
        <ActionDialog
            title="Mark as refunded"
            description={
                `Paid ${formatPrice(order.total)}, refunded ${formatPrice(refunded)}, left ${formatPrice(remaining)}. 
                Make the bank transfer first, then confirm here. This only records the refund, it does not send any money.
            `}
            action={action}
            pending={pending}
        >
            <input type="hidden" name="id" value={order.id} hidden/>
            <TextField 
                label="Amount" 
                inputMode="decimal" 
                {...bind("amount")}
                required
            />
            <TextField 
                label="Note (e.g. transfer number)" 
                {...bind("note")}
            />
        </ActionDialog>
    );
}