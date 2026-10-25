import { Button } from "@/components/ui/button";
import { BasketItem } from "@/db/queries/carts";
import { countTotal } from "@/lib/shop/cart/total";
import { formatPrice } from "@/lib/shop/products/format";
import { User } from "lucia";
import Link from "next/link";
import BasketLoginHint from "./basket-login-hint";

interface Props {
    items: BasketItem[];
    user?: User | null;
}

export default function BasketCheckout({items, user}: Props) {
    return(
        <div className="flex flex-col gap-3 items-end">
            <div className="flex justify-between font-medium">
                <span>Subtotal: {formatPrice(countTotal(items))}</span>
            </div>
            <p className="text-sm text-muted-foreground">
                Shipping calculated at checkout
            </p>
            {items.length > 0 && (
                <Button asChild className="self-end">
                    <Link href="/checkout">
                        Checkout
                    </Link>
                </Button>
            )}
            <BasketLoginHint user={user}/>
        </div>
    );
}