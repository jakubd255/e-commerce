import { PickupPointProvider } from "./pickup/types";

export interface TrackingSupport {
    required?: boolean;
    url?(number: string): string | null;
}

export interface ShippingRate {
    countries: readonly string[];
    price: number;
    freeFrom?: number;
}

export interface ShippingMethod {
    id: string;
    label: string;
    destination: "ADDRESS" | "PICKUP_POINT";
    cod: boolean;
    rates: readonly ShippingRate[];
    tracking?: TrackingSupport;
    pickup?: PickupPointProvider;
    instructions?: string;
}