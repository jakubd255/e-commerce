"use client";

import { SelectField, TextField } from "@/components/kit/form/fields";
import { AddressValues } from "@/lib/shop/address/values";
import { FieldErrors } from "@/lib/validation/checkout";
import countryList from "country-list";

type Bind = (name: keyof AddressValues) => {
    name?: string;
    value?: string;
    onValueChange?: (value: string) => void;
}

export type FieldMode = "hidden" | "optional" | "required";

interface Props {
    bind: Bind;
    errors?: FieldErrors;
    companyName?: FieldMode;
    taxId?: FieldMode;
}

const CONTRIES = countryList.getData().map(c => ({label: c.name, value: c.code}));

const label = (text: string, required = false) => required ? `*${text}` : text;

function Row({children}: {children: React.ReactNode}) {
    return <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{children}</div>;
}

export default function AddressFields({bind, errors, companyName = "optional", taxId = "optional"}: Props) {
    return(
        <>
            <Row>
                <TextField 
                    label={label("First name", true)}
                    {...bind("firstName")}
                    errors={errors?.firstName}
                />
                <TextField 
                    label={label("Last name", true)}
                    {...bind("lastName")}
                    errors={errors?.lastName}
                />
            </Row>
            <TextField 
                label={label("Phone", true)}
                {...bind("phone")}
                errors={errors?.phone}
            />
            {companyName !== "hidden" && (
                <TextField
                    label={label("Company name", companyName === "required")}
                    {...bind("companyName")}
                    errors={errors?.companyName}
                />
            )}
            {taxId !== "hidden" && (
                <TextField
                    label={label("Tax ID", taxId === "required")}
                    {...bind("taxId")}
                    errors={errors?.taxId}
                />
            )}
            <TextField 
                label={label("Street and house number", true)}
                {...bind("street")}
                errors={errors?.street}
            />
            <TextField 
                label={label("Address line 2", false)}
                {...bind("addressLine2")}
                errors={errors?.addressLine2}
            />
            <SelectField 
                label={label("Country", true)}
                {...bind("country")}
                options={CONTRIES} 
                defaultValue={"PL"}
                className="w-full"
                 errors={errors?.country}
            />
            <Row>
                <TextField 
                    label={label("Postal code", true)}
                    {...bind("postalCode")}
                    errors={errors?.postalCode}
                />
                <TextField 
                    label={label("City", true)}
                    {...bind("city")}
                    errors={errors?.city}
                />
            </Row>
            {/*<TextField 
                label={label("Region", false)}
                {...bind("region")}
                errors={errors?.region}
            />*/}
        </>
    );
}