import z from "zod";
import countryList from "country-list";
import { parsePhoneNumberFromString, type CountryCode } from "libphonenumber-js";

export const DEFAULT_COUNTRY = "PL";

const COUNTRY_CODES = new Set(countryList.getCodes().map(c => c.toUpperCase()));

const checkbox = z.preprocess(v => v === "on" || v === "true" || v === true, z.boolean());

export const addressBaseSchema = z.object({
    firstName: z.string().min(2).max(100),
    lastName:  z.string().min(2).max(100),
    phone:  z.string().min(2).max(30),
    companyName: z.string().max(255).optional().nullable(),
    taxId: z.string().max(100).optional().nullable(),
    street: z.string().min(2).max(255),
    addressLine2: z.string().max(30).optional().nullable(),
    country: z.string().trim().toUpperCase().refine(c => COUNTRY_CODES.has(c), "Invalid country"),
    postalCode: z.string().min(2).max(20),
    city: z.string().min(2).max(100),
    region: z.string().max(100).optional().nullable()
});

type AddressBase = z.infer<typeof addressBaseSchema>;

const validateAddress = (data: AddressBase, ctx: z.RefinementCtx) => {
    const phone = parsePhoneNumberFromString(data.phone, data.country as CountryCode);
    if(!phone?.isValid()) {
        ctx.addIssue({code: "custom", path: ["phone"], message: "Invalid phone number"});
    }

    if(data.country === "PL" && !/^\d{2}-\d{3}$/.test(data.postalCode)) {
        ctx.addIssue({code: "custom", path: ["postalCode"], message: "Format: 00-000"});
    }
};

const normalizeAddress = <T extends AddressBase>(data: T) => ({
    ...data,
    phone: parsePhoneNumberFromString(data.phone, data.country as CountryCode)!.format("E.164")
});

export const addAddressSchema = addressBaseSchema
    .extend({
        isDefaultBilling: checkbox,
        isDefaultShipping: checkbox
    })
    .superRefine(validateAddress)
    .transform(normalizeAddress);

export const updateAddressSchema = addressBaseSchema
    .extend({
        id: z.string().min(10),
        isDefaultBilling: checkbox,
        isDefaultShipping: checkbox
    })
    .superRefine(validateAddress)
    .transform(normalizeAddress);

export type AddressInput = z.output<typeof addAddressSchema>;