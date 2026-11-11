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
        <div className="flex justify-between items-center">
            <div className="flex gap-3 items-center">
                {product.images.length && (
                    <img
                        src={product.images[0].url}
                        className="aspect-square rounded w-full object-cover max-h-16 max-w-16"
                    />
                )}
                <div className="flex flex-col gap-2">
                    <span>
                        {product.name} {formatOptions(variant.options)}
                    </span>
                </div>
            </div>
            <span>
                {item.quantity} × {formatPrice(variant.price)}
            </span>
        </div>
    );
}