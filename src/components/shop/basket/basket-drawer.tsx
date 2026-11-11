"use client";

import { Button } from "@/components/ui/button";
import { Drawer, DrawerClose, DrawerContent, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import BasketItem from "./basket-item";
import Link from "next/link";
import TotalPrice from "./total-price";
import BasketTrigger from "./basket-trigger";
import { useBasket } from "./basket-provider";

export default function BasketDrawer() {
    const {items} = useBasket();
    const isEmpty = items.length === 0;

    return(
        <Drawer direction="right" handleOnly>
            <DrawerTrigger asChild>
                <BasketTrigger count={items.length}/>
            </DrawerTrigger>
            <DrawerContent className="data-[vaul-drawer-direction=right]:sm:max-w-lg" showCloseButton>
                <DrawerHeader>
                    <DrawerTitle>
                        Basket
                    </DrawerTitle>
                </DrawerHeader>
                <div className="flex flex-col gap-3 overflow-y-auto px-4">
                    {isEmpty 
                        ? "Your basket is empty" 
                        : items.map((item, index) => <BasketItem item={item} key={index}/>
                    )}
                </div>
                {!isEmpty && (
                    <DrawerFooter>
                        <TotalPrice items={items}/>
                        <DrawerClose asChild>
                            <Button variant="outline" asChild>
                                <Link href="/basket">
                                    View basket
                                </Link>
                            </Button>
                        </DrawerClose>
                        <DrawerClose asChild>
                            <Button asChild>
                                <Link href="/checkout">
                                    Checkout
                                </Link>
                            </Button>
                        </DrawerClose>
                    </DrawerFooter>
                )}
            </DrawerContent>
        </Drawer>
    );
}