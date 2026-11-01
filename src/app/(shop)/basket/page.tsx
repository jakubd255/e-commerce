import { Metadata } from "next";
import BasketContent from "@/components/shop/basket/basket-content";

export const metadata: Metadata = {
    title: "Basket"
}

export default function BasketPage() {    
    return(
        <div className="flex flex-col gap-3 items-center w-full">
            <h1 className="text-4xl font-bold">
                Basket
            </h1>
            <BasketContent/>
        </div>
    );
}