import { CartItemExtended } from "@/db/schema/cart-items";
import { formatOptions, formatPrice } from "@/lib/shop/products/format";
import DeleteBasketItemButton from "./delete-basket-item-button";
import BasketIetmQuantity from "./basket-item-quantity";
import { MAX_ITEM_QUANTITY } from "@/lib/shop/cart/constants";

export default function BasketItemCard({item}: {item: CartItemExtended}) {
    const {variant} = item;
    const image = variant.product.images[0];

    return(
        <div className="flex gap-3 rounded-md border p-3">
            {image ? (
                <img
                    src={image.url}
                    className="size-20 shrink-0 rounded object-cover"
                />
            ) : (
                <div className="size-20 shrink-0 rounded bg-muted"/>
            )}
            <div className="flex min-w-0 flex-1 flex-col gap-2">
                <div className="flex items-start justify-between gap-2">
                    <p className="min-w-0 font-medium wrap-break-word">
                        {variant.product.name} {formatOptions(variant.options)}
                    </p>
                    <DeleteBasketItemButton id={item.id}/>
                </div>
                <p className="text-sm text-muted-foreground">
                    {formatPrice(variant.price)}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <BasketIetmQuantity
                        item={item}
                        max={Math.min(variant.stock, MAX_ITEM_QUANTITY)}
                    />
                    <span className="font-medium">
                        {formatPrice(variant.price * item.quantity)}
                    </span>
                </div>
            </div>
        </div>
    );
}