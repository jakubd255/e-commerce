import { freeFrom } from "../free-from";
import { ShippingMethod } from "../types";

export const courier: ShippingMethod = {
    id: "courier",
    label: "Courier",
    destination: "ADDRESS",
    cod: false,
    isAvailable: ctx => ["PL"].includes(ctx.country),
    price: freeFrom(1500),
    tracking: {
        required: true,
        url: n => null
    }
}

export const courierCod: ShippingMethod = {
    id: "courier-cod",
    label: "Courier COD",
    destination: "ADDRESS",
    cod: true,
    instructions: "Pay the courier when your parcel arrives. Cash or card, depending on the courier.",
    isAvailable: ctx => ["PL"].includes(ctx.country),
    price: freeFrom(2000),
    tracking: {
        required: true,
        url: n => null
    }
}