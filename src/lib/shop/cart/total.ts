import { CartItemExtended } from "@/db/schema/cart-items";

export const countTotal = (items: CartItemExtended[]) => {
    if(!items.length) return 0;
    return items
        .map(item => item.quantity * item.variant.price)
        .reduce((sum, price) => sum + price);
}