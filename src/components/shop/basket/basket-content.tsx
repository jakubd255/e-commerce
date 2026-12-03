"use client";

import { useBasket } from "./basket-provider";
import { DataTable } from "@/components/data-table/data-table";
import BasketCheckout from "@/components/shop/basket/basket-checkout";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { columns } from "./basket-items-columns";
import BasketItemCard from "./basket-item-card";

export default function BasketContent() {
    const {items} = useBasket();

    if(items.length === 0) return(
        <div className="flex flex-col gap-3">
            <p>
                Your basket is empty.
            </p>
            <Button variant="outline" asChild>
                <Link href="/">
                    Continue shopping
                </Link>
            </Button>
        </div>
    );

    return(
        <div className="flex w-full flex-col gap-3">
            <div className="hidden md:block">
                <DataTable columns={columns} data={items}/>
            </div>
            <div className="flex flex-col gap-3 md:hidden">
                {items.map(item => (
                    <BasketItemCard key={item.id} item={item}/>
                ))}
            </div>
            <BasketCheckout items={items}/>
        </div>
    );
}