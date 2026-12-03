import { paymentMethods } from "./payments/registry";
import { isOffsite } from "./payments/types";
import { availablePayments } from "./rules";
import { PickupPoint } from "./shipping/pickup/types";
import { shippingMethods } from "./shipping/registry";
import { ShippingRate } from "./shipping/types";

export interface PaymentOption {
    id: string;
    label: string;
    offsite: boolean;
    instructions?: string;
}

export interface ShippingView {
    id: string;
    label: string;
    cod: boolean;
    destination: "ADDRESS" | "PICKUP_POINT";
    rates: readonly ShippingRate[];
    pickupPicker?: string;
    pickupPoints?: PickupPoint[];
    instructions?: string;
}

export type ShippingOption = Omit<ShippingView, "rates"> & {price: number};

export const getShippingViews = (): ShippingView[] =>
    shippingMethods.map(m => ({
        id: m.id,
        label: m.label,
        cod: m.cod,
        destination: m.destination,
        rates: m.rates,
        instructions: m.instructions,
        pickupPicker: m.pickup?.picker,
        pickupPoints: m.pickup?.points ? [...m.pickup.points] : undefined
    }));

export const getPaymentOptions = (currency: string): PaymentOption[] =>
    availablePayments(paymentMethods, currency).map(p => ({
        id: p.id,
        label: p.label,
        offsite: isOffsite(p),
        instructions: p.instructions
    }));