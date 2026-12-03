import { CartItemExtended } from "@/db/schema/cart-items";
import { countTotal } from "@/lib/shop/cart/total";
import { formatPrice } from "@/lib/shop/products/format";

interface Props {
    items: CartItemExtended[];
}

export default function TotalPrice({items}: Props) {
    if(!items.length) return null;
    
    return(
        <div className="flex justify-between">
            <span>
                Subtotal:
            </span>
            <span>
                {formatPrice(countTotal(items))}
            </span>
        </div>
    );
}