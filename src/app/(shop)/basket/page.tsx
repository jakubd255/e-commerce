"use client";

import { DataTable } from "@/components/data-table/data-table";
import { columns } from "./columns";
import BasketCheckout from "@/components/shop/basket/basket-checkout";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useBasket } from "@/components/shop/basket/basket-provider";

export default function BasketPage() {
    const {items} = useBasket();
    
    return(
        <div className="flex flex-col gap-3 items-center w-full">
            <h1 className="text-4xl font-bold">
                Basket
            </h1>
            {items.length === 0 ? (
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
            ) : (
                <div className="flex flex-col gap-3">
                    <DataTable columns={columns} data={items}/>
                    <BasketCheckout items={items}/>
                </div>
            )}
        </div>
    );
}