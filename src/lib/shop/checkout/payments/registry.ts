import { blik } from "./methods/blik";
import { card } from "./methods/card";
import { p24 } from "./methods/p24";
import { PaymentContext, PaymentMethod } from "./types";

const methods: PaymentMethod[] = [blik, p24, card];

export const getPaymentMethods = (ctx: PaymentContext) => methods.filter(m => m.isAvailable(ctx));
export const getPaymentMethod = (id: string) => methods.find(m => m.id === id);