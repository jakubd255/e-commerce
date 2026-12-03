import { PaymentMethod } from "../types";

export interface PaymentOrder {
    id: string;
    number: string;
    email: string;
    total: number;
    currency: string;
}

export interface CreatePaymentInput {
    order: PaymentOrder;
    method: PaymentMethod;
    successUrl: string;
    cancelUrl: string;
}

export interface PaymentProvider {
    createPayment(input: CreatePaymentInput): Promise<{redirectUrl: string; externalId: string | null}>;
}