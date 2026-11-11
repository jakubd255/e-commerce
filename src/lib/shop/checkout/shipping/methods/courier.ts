import { FREE_SHIPPING_FROM } from "@/lib/shop/config";
import { CheckoutContext } from "../../types";
import { ShippingMethod } from "../types";

const freeFrom = (price: number) => (ctx: CheckoutContext) => ctx.subtotal >= FREE_SHIPPING_FROM ? 0 : price;

export const courier: ShippingMethod = {
    id: "courier",
    label: "Courier",
    destination: "ADDRESS",
    cod: false,
    isAvailable: ctx => ["PL"].includes(ctx.country),
    price: freeFrom(1500)
}

export const courierCod: ShippingMethod = {
    id: "courier-cod",
    label: "Courier COD",
    destination: "ADDRESS",
    cod: true,
    isAvailable: ctx => ["PL"].includes(ctx.country),
    price: freeFrom(2000)
}