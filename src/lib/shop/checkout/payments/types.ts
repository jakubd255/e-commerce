import { CheckoutContext } from "../types";

export type PaymentKind = "PREPAID" | "COD";
export type ProviderId = "stripe" | "przelewy24";

export interface PaymentContext extends CheckoutContext {
}

export interface PaymentMethod {
    id: string;
    label: string;
    provider: ProviderId;
    providerMethodTypes?: string[];
    isAvailable(ctx: CheckoutContext): boolean;
}