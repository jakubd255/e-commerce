"use client";

import addToCartAction from "@/actions/cart/add-to-cart";
import { handleActionResult } from "@/lib/utils/action-result";
import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { useBasket } from "../basket/basket-provider";
import { CartItemExtended } from "@/db/schema/cart-items";

interface Props {
    productId: string;
    variantId?: string;
    quantity?: number;
    disabled?: boolean;
    className?: string;
    variant?: React.ComponentProps<typeof Button>["variant"];
    children?: React.ReactNode;
}

export default function AddToBasketButton({
    productId, 
    variantId, 
    quantity = 1, 
    disabled, 
    className, 
    variant = "outline", 
    children = "Add to basket"
}: Props) {
    const {addItem} = useBasket();
    const [pending, startTransition] = useTransition();

    const add = () => {
        if(!variantId) return;
        startTransition(async () => {
            const result = await addToCartAction(productId, variantId!, quantity);
            handleActionResult(result);
            if(result.item as CartItemExtended) {
                addItem(result.item);
            }
        });
    }

    return (
        <Button
            variant={variant}
            className={className}
            disabled={disabled || !variantId || pending}
            onClick={add}
        >
            {children}
        </Button>
    );
}