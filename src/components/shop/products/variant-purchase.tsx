"use client";

import { ProductListItem } from "@/db/queries/products";
import { formatPrice, formatPriceFrom } from "@/lib/shop/products/format";
import { CounterButton } from "../../ui/counter-button";
import { Button } from "../../ui/button";
import { useState, useTransition } from "react";
import SelectInput from "../../kit/form/select-input";
import { Label } from "../../ui/label";
import { handleActionResult } from "@/lib/utils/action-result";
import addToCartAction from "@/actions/cart/add-to-cart";
import { MAX_ITEM_QUANTITY } from "@/lib/shop/cart/constants";

interface Props {
    product: ProductListItem;
}

export default function VariantPurchase({product}: Props) {
    const [selection, setSelection] = useState<Record<string, string>>({});
    const [quantity, setQuantity] = useState(1);

    const {variants, optionNames} = product;

    const complete = optionNames.every(n => selection[n]);
    const variant = complete ? variants.find(v => optionNames.every(n => v.options[n] === selection[n])) : undefined;

    const valuesOf = (name: string) => [...new Set(variants.map(v => v.options[name]))];

    const inStock = (name: string, value: string) => {
        const next = {...selection, [name]: value};
        return variants.some(v => v.stock > 0 && Object.entries(next).every(([k, val]) => v.options[k] === val));
    }

    const select = (name: string, value: string) => {
        setSelection(prev => ({...prev, [name]: value}));
        setQuantity(1)
    }

    const available = !!variant && variant.stock > 0;

    const [pending, startTransition] = useTransition();

    const handleAddTobasket = async () => {
        if(!variant) return;
        startTransition(async () => {
            const result = await addToCartAction(product.id, variant.id, quantity);
            handleActionResult(result);
        });
    }
    
    return(
        <div className="flex flex-col gap-3 bg-transparent w-min">
            <span className="text-2xl font-extrabold">
                {variant ? formatPrice(variant.price) : formatPriceFrom(product.priceMin, product.priceMax)} 
            </span>
            {optionNames.map(name => (
                <div className="flex flex-col gap-1.5 max-w-xs" key={name}>
                    <Label>
                        {name}
                    </Label>
                    <SelectInput
                        className="w-full"
                        value={selection[name] ?? ""}
                        onValueChange={value => select(name, value)}
                        placeholder={`Select ${name.toLowerCase()}`}
                        options={valuesOf(name).map(value => ({
                            value,
                            label: inStock(name, value) ? value : `${value} (out of stock)`,
                        }))}
                    />
                </div>
            ))}
            {variant && (
                <span>
                    {available ? (
                        <>Stock: <b>{variant.stock}</b></>
                    ): "Out of stock"}
                </span>
            )}
            <div className="flex gap-3">
                <CounterButton
                    max={Math.min(variant?.stock || 0, MAX_ITEM_QUANTITY)}
                    value={quantity}
                    onChange={setQuantity}
                    disabled={!available}
                />
                <Button 
                    variant="outline" 
                    disabled={!available || !variant || pending} 
                    onClick={handleAddTobasket}
                >
                    Add to basket
                </Button>
            </div>
        </div>
    );
}