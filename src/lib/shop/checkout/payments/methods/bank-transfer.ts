import { PaymentMethod } from "../types";

const instructions = "Please make your payment directly to our bank account. "
    + "Use the order number as the payment title. "
    + "Your order will be processed once the payment is credited to our account.";

export const bankTransfer: PaymentMethod = {
    id: "bank-transfer",
    label: "Traditional bank transfer",
    provider: "manual",
    expiresInMs: 7 * 24 * 60 * 60 * 1000,
    instructions,
    isAvailable: ctx => ["PLN", "EUR"].includes(ctx.currency)
}