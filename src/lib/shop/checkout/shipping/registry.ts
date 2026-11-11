import { CheckoutContext } from "../types";
import { courier, courierCod } from "./methods/courier";

const methods = [courier, courierCod];

export const getShippingMethods = (ctx: CheckoutContext) => methods.filter(m => m.isAvailable(ctx));
export const getShippingMethod = (id: string) => methods.find(m => m.id === id);