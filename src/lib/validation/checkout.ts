import z from "zod";
import { jsonField } from "./json-field";
import { addressBaseSchema } from "./address";

const checkbox = z.string().optional().transform(v => v === "on" || v === "true");

export const checkoutSchema = z.object({
    email: z.string().trim().toLowerCase().email("Invalid e-mail").max(255),
    buyerType: z.enum(["PRIVATE", "COMPANY"]),
    billing: jsonField(addressBaseSchema),
    shipToDifferentAddress: checkbox,
    shipping: jsonField(addressBaseSchema).optional(),
    shippingMethodId: z.string().max(255),
    paymentMethodId: z.string().max(255),
    orderNotes: z.string().max(255).optional()
}).superRefine((data, ctx) => {
    if(data.buyerType === "COMPANY") {
        if(!data.billing.companyName) {
            ctx.addIssue({code: "custom", path: ["billing", "companyName"], message: "Required"});
        }
        if(!data.billing.taxId) {
            ctx.addIssue({code: "custom", path: ["billing", "taxId"], message: "Required"});
        }
    }
    if(data.shipToDifferentAddress && !data.shipping) {
        ctx.addIssue({code: "custom", path: ["shipping"], message: "Required"});
    }
}).transform(({email, buyerType, billing, shipToDifferentAddress, shipping, orderNotes, shippingMethodId, paymentMethodId}) => {
    const cleanBilling = buyerType === "COMPANY" ? billing: {...billing, companyName: "", taxId: ""};

    return {
        email,
        buyerType,
        billing: cleanBilling,
        shipping: shipToDifferentAddress && shipping ? {...shipping, taxId: ""} : cleanBilling,
        orderNotes,
        shippingMethodId,
        paymentMethodId
    }
});

export type FieldErrors = Record<string, string[] | undefined>;

export const scopeErrors = (errors: FieldErrors | undefined, prefix: string): FieldErrors => {
    const result: FieldErrors = {};
    if(!errors) return result;

    for(const [key, value] of Object.entries(errors)) {
        if(key.startsWith(`${prefix}.`)) {
            result[key.slice(prefix.length + 1)] = value;
        }
    }
    return result;
};