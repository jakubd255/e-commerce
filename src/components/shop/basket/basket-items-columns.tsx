"use client";

import BasketIetmQuantity from "@/components/shop/basket/basket-item-quantity";
import DeleteBasketItemButton from "@/components/shop/basket/delete-basket-item-button";
import { CartItemExtended } from "@/db/schema/cart-items";
import { MAX_ITEM_QUANTITY } from "@/lib/shop/cart/constants";
import { formatOptions, formatPrice } from "@/lib/shop/products/format";
import { ColumnDef } from "@tanstack/react-table";

export const columns: ColumnDef<CartItemExtended>[] = [
    {
        id: "image",
        cell: ({row: {original: {variant}}}) => variant.product.images.length > 0 && (
            <img
                src={variant.product.images[0].url}
                className="h-12 w-12 rounded object-cover"
            />
        )
    },
    {
        header: "Name",
        cell: ({row: {original: {variant}}}) => (
            <>
                {variant.product.name} {formatOptions(variant.options)}
            </>
        )
    },
    {
        header: "Price",
        cell: ({row: {original: {variant}}}) => formatPrice(variant.price)
    },
    {
        header: "Quantity",
        cell: ({row: {original: item}}) => (
            <BasketIetmQuantity 
                item={item}
                max={Math.min(item.variant.stock, MAX_ITEM_QUANTITY)}
            />
        )
    },
    {
        header: "Amount",
        cell: ({row: {original: item}}) => formatPrice(item.variant.price*item.quantity)
    },
    {
        id: "actions",
        cell: ({row: {original: item}}) => (<DeleteBasketItemButton id={item.id}/>)
    }
];