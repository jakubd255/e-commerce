import { getCurrentCart } from "./current";
import { mergeGuestCartAggregate } from "@/db/queries/carts";

export const mergeCart = async (id: string) => {
    const cart = await getCurrentCart();
    if(!cart) return;
    await mergeGuestCartAggregate(cart, id);
}