import z from "zod";
import { jsonField } from "./json-field";
import { addressSchema } from "./address";
import { checkbox, email } from "./shared";

const buyerType = z.enum(["PRIVATE", "COMPANY"]);
const methodId = z.string().min(1).max(100);
const pickupPointId = z.string().min(1).max(100);
const billing = jsonField(addressSchema);
const shipping = jsonField(addressSchema);
const orderNotes = z.string().max(255).optional();

export const checkoutSchema = z.object({
    email,
    buyerType,
    billing,
    shipToDifferentAddress: checkbox,
    shipping: shipping.optional(),
    shippingMethodId: methodId,
    paymentMethodId: methodId.optional(),
    pickupPointId: pickupPointId.optional(),
    orderNotes
}).superRefine((d, ctx) => {
    const required = (path: string[]) =>
        ctx.addIssue({code: "custom", path, message: "Required"});

    if(d.buyerType === "COMPANY") {
        if(!d.billing.companyName) required(["billing", "companyName"]);
        if(!d.billing.taxId) required(["billing", "taxId"]);
    }
    if(d.shipToDifferentAddress && !d.shipping) required(["shipping"]);
}).transform(({buyerType, billing, shipToDifferentAddress, shipping, ...rest}) => {
    const finalBilling = buyerType === "COMPANY"
        ? billing
        : {...billing, companyName: "", taxId: ""};

    const finalShipping = shipToDifferentAddress && shipping
        ? {...shipping, taxId: ""}
        : finalBilling;

    return {...rest, buyerType, billing: finalBilling, shipping: finalShipping};
});

export type FieldErrors = Record<string, string[] | undefined>;

export const scopeErrors = (errors: FieldErrors | undefined, prefix: string): FieldErrors => {
    const result: FieldErrors = {};
    for(const [key, value] of Object.entries(errors ?? {})) {
        if(key.startsWith(`${prefix}.`)) result[key.slice(prefix.length + 1)] = value;
    }
    return result;
}