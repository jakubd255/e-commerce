import { Order } from "@/db/schema/orders";
import { BANK_TRANSFER_DETAILS } from "@/lib/shop/config";
import { formatPrice } from "@/lib/shop/products/format";
import { formatDateTimeShort } from "@/lib/utils/date-format";

interface Props {
    order: Order;
}

export default function OrderBankTransfer({order}: Props) {
    const {recipient, iban, bankName} = BANK_TRANSFER_DETAILS;

    const rows: [string, string][] = [
        ["Recipient", recipient],
        ["Bank", bankName],
        ["Account number", iban],
        ["Transfer title", `Order ${order.number}`],
        ["Amount", formatPrice(order.total)]
    ];

    return(
        <div className="flex flex-col gap-1 text-sm w-full sm:w-96">
            {rows.map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4">
                    <span className="text-muted-foreground">
                        {label}
                    </span>
                    <span className="break-all text-right">
                        {value}
                    </span>
                </div>
            ))}
            {order.expiresAt && (
                <p className="mt-2 text-muted-foreground">
                    Unpaid orders are cancelled on {formatDateTimeShort(order.expiresAt)}.
                </p>
            )}
        </div>
    );
}