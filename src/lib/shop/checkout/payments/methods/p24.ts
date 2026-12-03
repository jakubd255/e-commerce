import { createStripeMethod } from "./stripe";

export const p24 = createStripeMethod({
    id: "p24",
    label: "Przelewy24",
    types: ["p24"],
    currencies: ["PLN", "EUR"]
});