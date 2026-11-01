"use client";

import { useBasket } from "./basket-provider";
import { DataTable } from "@/components/data-table/data-table";
import BasketCheckout from "@/components/shop/basket/basket-checkout";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { columns } from "./basket-items-columns";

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
        <div className="flex flex-col gap-3">
            <DataTable columns={columns} data={items}/>
            <BasketCheckout items={items}/>
        </div>
    );
}