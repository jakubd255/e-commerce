"use client";

import updateCartItemAction from "@/actions/cart/update-cart-item";
import CounterButton from "@/components/ui/counter-button";
import { CartItemExtended } from "@/db/schema/cart-items";
import { MAX_ITEM_QUANTITY } from "@/lib/shop/cart/constants";
import { handleActionResult } from "@/lib/utils/action-result";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { useBasket } from "./basket-provider";

const DELAY_MS = 500;

interface Props {
    item: CartItemExtended;
    max: number;
}

export default function BasketIetmQuantity({item, max = MAX_ITEM_QUANTITY}: Props) {
    const {updateItemQuantity} = useBasket();

    const {quantity} = item;

    const [value, setValue] = useState(quantity);
    const [pending, startTransition] = useTransition();

    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
    const latest = useRef(quantity);
    const server = useRef(quantity);
    server.current = quantity;

    const commit = useCallback(() => {
        timer.current = undefined;
        const target = latest.current;
        if(target === server.current) return;

        startTransition(async () => {
            const result = await updateCartItemAction(item.id, target);
            handleActionResult(result);
            if(result.success) {
                updateItemQuantity(item.id, target);
            }
            else {
                latest.current = server.current;
                setValue(server.current);
            }
        });
    }, [item.id]);

    const change = (next: number) => {
        setValue(next);
        latest.current = next;
        clearTimeout(timer.current);
        timer.current = setTimeout(commit, DELAY_MS);
    };

    useEffect(() => {
        if(!timer.current) {
            latest.current = quantity;
            setValue(quantity);
        }
    }, [quantity]);

    useEffect(() => () => {
        if(timer.current) {
            clearTimeout(timer.current);
            commit();
        }
    }, [commit]);

    return(
        <CounterButton
            value={value}
            onChange={change}
            min={0}
            max={max}
            className={pending ? "opacity-70" : undefined}
        />
    );
}