"use client";

import { formatPrice } from "@/lib/shop/products/format";
import { useCheckout } from "./checkout-provider";
import FreeShippingNotice from "./free-shipping-notice";

function SummaryRow({label, value, hint, bold}: {label: string; value: string; hint?: string; bold?: boolean}) {
    return(
        <div className={`flex justify-between gap-6 ${bold ? "text-lg font-bold" : ""}`}>
            <div className="flex flex-col">
                <span>
                    {label}
                </span>
                {hint && (
                    <span className="text-sm text-muted-foreground">
                        {hint}
                    </span>
                )}
            </div>
            <span>
                {value}
            </span>
        </div>
    );
}

export default function CheckoutSummary() {
    const {subtotal, total, shipping, payment} = useCheckout();

    return(
        <div className="flex flex-col gap-3 border-t pt-6">
            <SummaryRow label="Subtotal" value={formatPrice(subtotal)}/>
            <SummaryRow
                label="Shipping"
                hint={shipping?.label}
                value={!shipping ? "—" : shipping.price === 0 ? "Free" : formatPrice(shipping.price)}
            />
            <FreeShippingNotice subtotal={subtotal}/>
            <SummaryRow
                label="Payment"
                value={shipping?.cod ? "Pay on delivery" : payment?.label ?? "—"}
            />
            <div className="border-t pt-3">
                <SummaryRow label="Total" value={formatPrice(total)} bold/>
            </div>
        </div>
    );
}