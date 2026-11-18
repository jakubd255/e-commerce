import { CheckoutContext } from "../types";
import { PickupPointProvider } from "./pickup/types";

export interface TrackingSupport {
    required?: boolean;
    url(number: string): string | null;
}

export interface ShippingMethod {
    id: string;
    label: string;
    destination: "ADDRESS" | "PICKUP_POINT";
    cod: boolean;
    tracking?: TrackingSupport;
    pickup?: PickupPointProvider;
    instructions?: string;
    isAvailable(ctx: CheckoutContext): boolean;
    price(ctx: CheckoutContext): number;
}