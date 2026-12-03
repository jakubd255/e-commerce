import { Address } from "@/db/schema/addresses";

export type AddressValues = {
    firstName: string;
    lastName: string;
    phone: string;
    companyName: string;
    taxId: string;
    street: string;
    addressLine2: string;
    country: string;
    postalCode: string;
    city: string;
    region: string;
}

export const EMPTY_ADDRESS: AddressValues = {
    firstName: "",
    lastName: "",
    phone: "",
    companyName: "",
    taxId: "",
    street: "",
    addressLine2: "",
    country: "PL",
    postalCode: "",
    city: "",
    region: ""
}

export const addressToValues = (a: Address): AddressValues => ({
    firstName: a.firstName,
    lastName: a.lastName,
    phone: a.phone ?? "",
    companyName: a.companyName ?? "",
    taxId: a.taxId ?? "",
    street: a.street,
    addressLine2: a.addressLine2 ?? "",
    country: a.country,
    postalCode: a.postalCode,
    city: a.city,
    region: a.region ?? ""
});

export const addressLabel = (a: Address) => `${a.street}, ${a.postalCode} ${a.city}`;