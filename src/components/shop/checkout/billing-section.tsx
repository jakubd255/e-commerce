"use client";

import Section from "@/components/kit/section";
import BuyerTypeSelect, { BuyerType } from "./buyer-type-select";
import { CheckboxField, TextareaField } from "@/components/kit/form/fields";
import { useState } from "react";
import AddressBlock from "./address-block";
import { FieldGroup } from "@/components/kit/form/form";
import { Address } from "@/db/schema/addresses";
import { useDefaultAddresses } from "@/lib/shop/address/use-default-addresses";
import { FieldErrors } from "@/lib/validation/checkout";

interface Props {
    addresses: Address[];
    errors?: FieldErrors
}

export default function BillingSection({addresses, errors}: Props) {
    const defaults = useDefaultAddresses(addresses);

    const [buyerType, setBuyerType] = useState<BuyerType>(defaults.buyerType);
    const [shipToDifferent, setShipToDifferent] = useState(defaults.shipToDifferent);

    const companyField = buyerType === "COMPANY" ? "required" : "hidden";

    const [notes, setNotes] = useState("");
    
    return(
        <Section title="Billing data">
            <FieldGroup>
                <BuyerTypeSelect 
                    value={buyerType} 
                    onValueChange={setBuyerType}
                />
                <AddressBlock
                    name="billing"
                    companyName={companyField}
                    taxId={companyField}
                    addresses={addresses}
                    defaultAddress={defaults.billing}
                    errors={errors}
                />
            </FieldGroup>
            <CheckboxField 
                label="Send to different address?"
                name="shipToDifferentAddress"
                value={String(shipToDifferent)}
                onValueChange={v => setShipToDifferent(v === "true")}
            />
            {shipToDifferent && (
                <AddressBlock
                    name="shipping"
                    companyName="optional"
                    taxId="hidden"
                    addresses={addresses}
                    defaultAddress={defaults.shipping}
                    errors={errors}
                />
            )}
            <TextareaField 
                label="Order notes"
                name="orderNotes"
                value={notes}
                onValueChange={setNotes}
                errors={errors?.orderNotes}
            />
        </Section>
    );
}