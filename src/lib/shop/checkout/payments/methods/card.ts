import { createStripeMethod } from "./stripe";

export const card = createStripeMethod({
    id: "card",
    label: "Credit / debit card",
    types: ["card"],
    currencies: ["PLN", "EUR", "USD"]
});