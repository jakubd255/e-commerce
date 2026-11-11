import { createStripeMethod } from "./stripe";

export const blik = createStripeMethod({
    id: "blik",
    label: "BLIK",
    types: ["blik"],
    currencies: ["PLN"]
});