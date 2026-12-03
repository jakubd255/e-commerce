import { courier, courierCod } from "./methods/courier";
import { parcelBox } from "./methods/parcelbox";
import { ShippingMethod } from "./types";

export const shippingMethods: readonly ShippingMethod[] = [
    courier, 
    courierCod, 
    parcelBox
];

export const getShippingMethod = (id: string) => shippingMethods.find(m => m.id === id);

export const getTrackingUrl = (methodId: string, number: string | null) => {
    if(!number) return null;
    return getShippingMethod(methodId)?.tracking?.url?.(encodeURIComponent(number)) ?? null;
}