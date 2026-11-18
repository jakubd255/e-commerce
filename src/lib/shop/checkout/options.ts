import { getPaymentMethods } from "./payments/registry";
import { PickupPoint } from "./shipping/pickup/types";
import { getShippingMethods } from "./shipping/registry";
import { CheckoutContext } from "./types";

export interface PaymentOption {
    id: string;
    label: string;
    offsite: boolean;
    instructions?: string;
}

export interface ShippingOption {
    id: string;
    label: string;
    price: number;
    cod: boolean;
    destination: "ADDRESS" | "PICKUP_POINT";
    pickupPicker?: string;
    pickupPoints?: PickupPoint[];
    instructions?: string;
}

export const getCheckoutOptions = (ctx: CheckoutContext) => {
    return {
        shipping: getShippingMethods(ctx).map(s => ({
            id: s.id,
            label: s.label,
            price: s.price(ctx),
            cod: s.cod,
            destination: s.destination,
            instructions: s.instructions,
            pickupPicker: s.pickup?.picker,
            pickupPoints: s.pickup?.points?.filter(p => p.country === ctx.country)
        })),
        payments: getPaymentMethods(ctx).map(p => ({
            id: p.id,
            label: p.label,
            offsite: p.provider !== "manual",
            instructions: p.instructions
        }))
    }
}