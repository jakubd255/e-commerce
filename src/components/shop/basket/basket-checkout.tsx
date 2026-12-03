import { Button } from "@/components/ui/button";
import { countTotal } from "@/lib/shop/cart/total";
import { formatPrice } from "@/lib/shop/products/format";
import Link from "next/link";
import BasketLoginHint from "./basket-login-hint";
import { CartItemExtended } from "@/db/schema/cart-items";

interface Props {
    items: CartItemExtended[];
}

export default function BasketCheckout({items}: Props) {
    return(
        <div className="flex w-full flex-col gap-3 items-end">
            <div className="flex justify-between font-medium">
                <span>
                    Subtotal: {formatPrice(countTotal(items))}
                </span>
            </div>
            <p className="text-sm text-muted-foreground">
                Shipping calculated at checkout
            </p>
            {items.length > 0 && (
                <Button className="w-full sm:w-auto" asChild>
                    <Link href="/checkout">
                        Checkout
                    </Link>
                </Button>
            )}
            <BasketLoginHint/>
        </div>
    );
}