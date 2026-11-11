import { FREE_SHIPPING_FROM } from "@/lib/shop/config";
import { formatPrice } from "@/lib/shop/products/format";

export default function FreeShippingNotice({subtotal}: {subtotal: number}) {
    const missing = FREE_SHIPPING_FROM - subtotal;
    const reached = missing <= 0;
    const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_FROM) * 100));

    return(
        <div className="flex flex-col gap-1.5">
            <p className="text-sm text-muted-foreground">
                {reached
                    ? "You've got free shipping!"
                    : `Add ${formatPrice(missing)} more to get free shipping`}
            </p>
            {/*<div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{width: `${progress}%`}}
                />
            </div>*/}
        </div>
    );
}