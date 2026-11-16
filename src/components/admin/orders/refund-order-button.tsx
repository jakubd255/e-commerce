"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Order } from "@/db/schema/orders";
import RefundOrderDialog from "./refund-order-dialog";
import DialogLauncher from "@/components/kit/dialog-launcher";

export default function RefundOrderButton({order}: {order: Order}) {
    const [open, setOpen] = useState(false);

    return(
        <>
            <Button variant="outline" onClick={() => setOpen(true)}>
                Mark as refunded
            </Button>
            {open ? (
                <DialogLauncher open={open} onOpenChange={setOpen}>
                    <RefundOrderDialog order={order}/>
                </DialogLauncher>
            ) : null}
        </>
    );
}