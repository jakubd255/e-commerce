import { OrderItem } from "@/db/schema/order-items";
import { formatOptions, formatPrice } from "@/lib/shop/products/format";

interface Props {
    item: OrderItem;
}

export default function OrderItemRow({item}: Props) {
    return(
        <div className="flex justify-between items-center gap-4">
            <div className="flex gap-3 items-center">
                {item.image && (
                    <img
                        src={item.image.url}
                        alt={item.productName}
                        className="aspect-square rounded w-full object-cover max-h-16 max-w-16"
                    />
                )}
                <div className="flex flex-col">
                    <span>
                        {item.productName} {formatOptions(item.options)}
                    </span>
                    <span className="text-sm text-muted-foreground">
                        SKU: {item.sku}
                    </span>
                </div>
            </div>
            <span className="whitespace-nowrap">
                {item.quantity} × {formatPrice(item.unitPrice)}
            </span>
        </div>
    );
}