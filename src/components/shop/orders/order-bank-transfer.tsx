import { DetailList, DetailRow } from "@/components/kit/detail-list";
import { Order } from "@/db/schema/orders";
import { BANK_TRANSFER_DETAILS } from "@/lib/shop/config";
import { formatPrice } from "@/lib/shop/products/format";
import { formatDateTimeShort } from "@/lib/utils/date-format";

export default function OrderBankTransfer({order}: {order: Order}) {
    const {recipient, iban, bankName} = BANK_TRANSFER_DETAILS;

    return(
        <div className="flex flex-col gap-3 w-full text-sm">
            <p>
                Please make a transfer using the details below. 
                We will process your order once the payment is credited to our account.
            </p>
            <DetailList className="sm:w-full">
                <DetailRow label="Recipient">
                    {recipient}
                </DetailRow>
                <DetailRow label="Bank">
                    {bankName}
                </DetailRow>
                <DetailRow 
                    label="Account number" 
                    valueClassName="font-mono whitespace-nowrap" 
                    stackedOnMobile
                >
                    {iban}
                </DetailRow>
                <DetailRow label="Transfer title">
                    Order {order.number}
                </DetailRow>
                <DetailRow label="Amount" bold>
                    {formatPrice(order.total)}
                </DetailRow>
            </DetailList>
            {order.expiresAt && (
                <p className="text-muted-foreground">
                    Please pay by {formatDateTimeShort(order.expiresAt)}, otherwise the order will be cancelled.
                </p>
            )}
        </div>
    );
}