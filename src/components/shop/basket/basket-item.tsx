"use client";

import { formatOptions, formatPrice } from "@/lib/shop/products/format";
import Link from "next/link";
import DeleteBasketItemButton from "./delete-basket-item-button";
import { CartItemExtended } from "@/db/schema/cart-items";
import { DrawerClose } from "@/components/ui/drawer";

interface Props {
    item: CartItemExtended;
}

export default function BasketItem({item}: Props) {
    const {variant} = item;
    const {product} = variant;

    return(
        <div className="flex justify-between">
            <div className="flex gap-3">
                {product.images.length && (
                    <img
                        src={product.images[0].url}
                        className="aspect-square rounded w-full object-cover max-h-16 max-w-16"
                    />
                )}
                <div className="flex flex-col gap-2">
                    <DrawerClose asChild>
                        <Link href={`/product/${product.slug}`}>
                            {product.name} {formatOptions(variant.options)}
                        </Link>
                    </DrawerClose>
                    <span>
                        {item.quantity} × {formatPrice(variant.price)}
                    </span>
                </div>
            </div>
            <DeleteBasketItemButton id={item.id}/>
        </div>
    );
}