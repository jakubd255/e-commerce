import { FREE_SHIPPING_FROM } from "@/lib/shop/config";
import { ShippingMethod } from "../types";

export const courier: ShippingMethod = {
    id: "courier",
    label: "Courier",
    destination: "ADDRESS",
    cod: false,
    rates: [
        {
            countries: ["PL"], 
            price: 1500, 
            freeFrom: FREE_SHIPPING_FROM
        },
        {
            countries: ["DE", "CZ"], 
            price: 4900
        }
    ],
    tracking: {required: true}
}

export const courierCod: ShippingMethod = {
    id: "courier-cod",
    label: "Courier COD",
    destination: "ADDRESS",
    cod: true,
    instructions: "Pay the courier when your parcel arrives. Cash or card, depending on the courier.",
    rates: [
        {
            countries: ["PL"], 
            price: 2000, 
            freeFrom: FREE_SHIPPING_FROM
        }
    ],
    tracking: {required: true}
}