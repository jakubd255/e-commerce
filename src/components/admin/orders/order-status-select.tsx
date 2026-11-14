"use client";

import DialogLauncher from "@/components/kit/dialog-launcher";
import SelectInput, { SelectOption } from "@/components/kit/form/select-input";
import { Order } from "@/db/schema/orders";
import { nextStatuses, OrderStatus, STATUS_LABELS } from "@/lib/shop/orders/status";
import { useState } from "react";
import UpdateOrderStatusDialog from "./update-order-status-dialog";

interface Props {
    order: Order;
}

const getOptions = (current: OrderStatus): SelectOption[] => {
    const next = nextStatuses(current).map(status => ({
        value: status,
        label: STATUS_LABELS[status]
    }));

    return [
        {value: current, label: STATUS_LABELS[current], disabled: true},
        ...next
    ];
}

export default function OrderStatusSelect({order}: Props) {
    const [pendingStatus, setPendingStatus] = useState<OrderStatus | null>(null);
    const options = getOptions(order.status);

    return(
        <>
            <SelectInput
                options={options}
                value={order.status}
                onValueChange={value => setPendingStatus(value as OrderStatus)}
                disabled={options.length === 1}
            />
            {pendingStatus ? (
                <DialogLauncher
                    open={!!pendingStatus}
                    onOpenChange={() => setPendingStatus(null)}
                >
                    <UpdateOrderStatusDialog
                        order={order}
                        status={pendingStatus}
                    />
                </DialogLauncher>
            ) : null}
        </>
    );
}