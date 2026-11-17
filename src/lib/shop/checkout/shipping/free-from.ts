import { FREE_SHIPPING_FROM } from "../../config";
import { CheckoutContext } from "../types";

export const freeFrom = (price: number) => (ctx: CheckoutContext) => ctx.subtotal >= FREE_SHIPPING_FROM ? 0 : price;