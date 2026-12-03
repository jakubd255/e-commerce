import { ShippingMethod, ShippingRate, TrackingSupport } from "../types";
import { PickupPointProvider } from "./types";

interface PickupMethodConfig {
    id: string;
    label: string;
    pickup: PickupPointProvider;
    rates: readonly ShippingRate[];
    tracking?: TrackingSupport;
}

export const createPickupMethod = ({id, label, pickup, rates, tracking}: PickupMethodConfig): ShippingMethod => ({
    id,
    label,
    pickup,
    rates,
    tracking,
    destination: "PICKUP_POINT",
    cod: false
});