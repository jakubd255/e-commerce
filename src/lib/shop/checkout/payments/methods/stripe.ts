import { PaymentMethod } from "../types";

interface StripeMethodConfig {
    id: string;
    label: string;
    types: string[];
    currencies: string[];
}

export const createStripeMethod = ({id, label, types, currencies}: StripeMethodConfig): PaymentMethod => ({
    id,
    label,
    currencies,
    provider: "stripe",
    providerMethodTypes: types
});