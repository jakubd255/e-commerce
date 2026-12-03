import { bankTransfer } from "./methods/bank-transfer";
import { blik } from "./methods/blik";
import { card } from "./methods/card";
import { p24 } from "./methods/p24";
import { PaymentMethod } from "./types";

export const paymentMethods: readonly PaymentMethod[] = [
    p24, 
    blik, 
    card, 
    bankTransfer
];

export const getPaymentMethod = (id: string) => paymentMethods.find(m => m.id === id);