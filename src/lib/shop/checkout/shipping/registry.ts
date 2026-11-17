import { CheckoutContext } from "../types";
import { courier, courierCod } from "./methods/courier";
import { parcelBox } from "./methods/parcelbox";

const methods = [courier, courierCod, parcelBox];

export const getShippingMethods = (ctx: CheckoutContext) => methods.filter(m => m.isAvailable(ctx));
export const getShippingMethod = (id: string) => methods.find(m => m.id === id);

export const getTrackingUrl = (methodId: string, number: string | null) => {
    if(!number) return null;
    return getShippingMethod(methodId)?.tracking?.url(encodeURIComponent(number)) ?? null;
}