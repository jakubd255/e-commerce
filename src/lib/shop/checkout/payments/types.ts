export type ProviderId = "stripe" | "manual";

export interface PaymentMethod {
    id: string;
    label: string;
    provider: ProviderId;
    currencies: readonly string[];
    providerMethodTypes?: string[];
    expiresInMs?: number;
    instructions?: string;
}

export const isOffsite = (m: PaymentMethod) => m.provider !== "manual";