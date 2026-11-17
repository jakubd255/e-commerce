import { CheckoutContext } from "../types";

export type ProviderId = "stripe" | "przelewy24" | "manual";

export interface PaymentContext extends CheckoutContext {
}

export interface PaymentMethod {
    id: string;
    label: string;
    provider: ProviderId;
    providerMethodTypes?: string[];
    expiresInMs?: number;
    instructions?: string;
    isAvailable(ctx: CheckoutContext): boolean;
}