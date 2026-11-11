import { CheckoutContext } from "../types";

export interface ShippingMethod {
    id: string;
    label: string;
    destination: "ADDRESS" | "PICKUP_POINT";
    cod: boolean;
    isAvailable(ctx: CheckoutContext): boolean;
    price(ctx: CheckoutContext): number;
}