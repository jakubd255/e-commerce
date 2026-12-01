"use client";

import { formatOptions, formatPrice } from "@/lib/shop/products/format";
import { CartItemExtended } from "@/db/schema/cart-items";

interface Props {
    item: CartItemExtended;
}

export default function CheckoutBasketItem({item}: Props) {
    const {variant} = item;
    const {product} = variant;

    return(
        <div className="flex justify-between items-center gap-3">
            <div className="flex min-w-0 flex-1 gap-3 items-center">
                {product.images.length && (
                    <img
                        src={product.images[0].url}
                        className="aspect-square rounded w-full object-cover max-h-16 max-w-16"
                    />
                )}
                <div className="flex min-w-0 flex-col gap-2">
                    <span>
                        {product.name} {formatOptions(variant.options)}
                    </span>
                </div>
            </div>
            <span className="shrink-0 whitespace-nowrap">
                {item.quantity} × {formatPrice(variant.price)}
            </span>
        </div>
    );
}