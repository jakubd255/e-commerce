"use client";

import addToCartAction from "@/actions/cart/add-to-cart";
import { handleActionResult } from "@/lib/utils/action-result";
import { useTransition } from "react";
import { Button } from "../../ui/button";

interface Props {
    productId: string;
    variantId?: string;
    quantity?: number;
    disabled?: boolean;
    className?: string;
    children?: React.ReactNode;
}

export default function AddToCartButton({productId, variantId, quantity = 1, disabled, className, children = "Add to basket"}: Props) {
    const [pending, startTransition] = useTransition();

    const add = () => startTransition(async () => {
        const result = await addToCartAction(productId, variantId!, quantity);
        handleActionResult(result);
    });

    return (
        <Button
            variant="outline"
            className={className}
            disabled={disabled || !variantId || pending}
            onClick={add}
        >
            {children}
        </Button>
    );
}