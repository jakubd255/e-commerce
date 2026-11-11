import { getPaymentMethods } from "./payments/registry";
import { getShippingMethods } from "./shipping/registry";
import { CheckoutContext } from "./types";

export interface PaymentOption {
    id: string;
    label: string;
}

export interface ShippingOption {
    id: string;
    label: string;
    price: number;
    cod: boolean;
}

export function getCheckoutOptions(ctx: CheckoutContext) {
    return {
        shipping: getShippingMethods(ctx).map(s => ({
            id: s.id, label: s.label, price: s.price(ctx), cod: s.cod
        })),
        payments: getPaymentMethods(ctx).map(p => ({id: p.id, label: p.label}))
    }
}