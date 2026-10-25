import { BasketItem } from "@/db/queries/carts";

export const countTotal = (items: BasketItem[]) => {
    if(!items.length) return 0;
    return items
        .map(item => item.quantity * item.variant.price)
        .reduce((sum, price) => sum + price);
}