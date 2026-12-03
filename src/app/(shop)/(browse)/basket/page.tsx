import { Metadata } from "next";
import BasketContent from "@/components/shop/basket/basket-content";

export const metadata: Metadata = {
    title: "Basket"
}

export default async function BasketPage() {
    return(
        <div className="flex flex-col gap-3 items-center w-full">
            <h1 className="text-3xl sm:text-4xl font-bold w-full text-left">
                Basket
            </h1>
            <BasketContent/>
        </div>
    );
}