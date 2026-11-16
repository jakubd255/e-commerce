import z from "zod";
import countryList from "country-list";
import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js";
import { checkbox, defaultText, id, text } from "./shared";

const COUNTRY_CODES = new Set(countryList.getCodes().map(c => c.toUpperCase()));

const personName = text(2, 100);
const phone = text(2, 30);
const postalCode = text(2, 20);

const country = z.string()
    .trim()
    .toUpperCase()
    .refine(c => COUNTRY_CODES.has(c), "Invalid country");

export const addressFields = z.object({
    firstName: personName,
    lastName: personName,
    phone,
    companyName: defaultText(255),
    taxId: defaultText(100),
    street: text(2, 255),
    addressLine2: defaultText(255),
    country,
    postalCode,
    city: text(2, 100),
    region: defaultText(100)
});

type Fields = z.infer<typeof addressFields>;

const parsePhone = (a: Pick<Fields, "phone" | "country">) =>
    parsePhoneNumberFromString(a.phone, a.country as CountryCode);

const checkAddress = (a: Fields, ctx: z.RefinementCtx) => {
    if(!parsePhone(a)?.isValid()) {
        ctx.addIssue({
            code: "custom",
            path: ["phone"],
            message: "Invalid phone number"
        });
    }
    if(a.country === "PL" && !/^\d{2}-\d{3}$/.test(a.postalCode)) {
        ctx.addIssue({
            code: "custom",
            path: ["postalCode"],
            message: "Format: 00-000"
        });
    }
}

const normalizeAddress = <T extends Fields>(a: T) => ({
    ...a,
    phone: parsePhone(a)!.format("E.164")
});

const flags = {
    isDefaultBilling: checkbox, 
    isDefaultShipping: checkbox
}

export const addressSchema = addressFields
    .superRefine(checkAddress)
    .transform(normalizeAddress);

export const addAddressSchema = addressFields.extend(flags)
    .superRefine(checkAddress)
    .transform(normalizeAddress);

export const updateAddressSchema = addressFields.extend({id, ...flags})
    .superRefine(checkAddress)
    .transform(normalizeAddress);

export type AddressInput = z.output<typeof addAddressSchema>;