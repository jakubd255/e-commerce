import { DataTable } from "@/components/data-table/data-table";
import { getCurrentCartItems } from "@/lib/shop/cart/current";
import { columns } from "./columns";
import { validateRequest } from "@/lib/auth/session";
import BasketCheckout from "@/components/shop/basket/basket-checkout";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function BasketPage() {
    const [items, {user}] = await Promise.all([
        await getCurrentCartItems(),
        await validateRequest()
    ]);
    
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
                    <BasketCheckout items={items} user={user}/>
                </div>
            )}
        </div>
    );
}