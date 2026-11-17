import { CheckoutContext } from "../../types";
import { ShippingMethod, TrackingSupport } from "../types";
import { PickupPointProvider } from "./types";

interface PickupMethodConfig {
    id: string;
    label: string;
    pickup: PickupPointProvider;
    price: (ctx: CheckoutContext) => number; 
    tracking?: TrackingSupport; 
    countries?: string[];
}

export const createPickupMethod = (cfg: PickupMethodConfig): ShippingMethod => ({
    id: cfg.id, 
    label: cfg.label,
    destination: "PICKUP_POINT", 
    cod: false,
    pickup: cfg.pickup, 
    tracking: cfg.tracking,
    isAvailable: ctx => (cfg.countries ?? ["PL"]).includes(ctx.country),
    price: cfg.price
});