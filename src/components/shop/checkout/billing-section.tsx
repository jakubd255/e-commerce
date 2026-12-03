"use client";

import Section from "@/components/kit/section";
import BuyerTypeSelect, { BuyerType } from "./buyer-type-select";
import { CheckboxField, TextareaField } from "@/components/kit/form/fields";
import { useEffect, useState } from "react";
import AddressBlock from "./address-block";
import { FieldGroup } from "@/components/kit/form/form";
import { Address } from "@/db/schema/addresses";
import { useDefaultAddresses } from "@/lib/shop/address/use-default-addresses";
import { FieldErrors } from "@/lib/validation/checkout";
import { useCheckout } from "./checkout-provider";
import { useFormValues } from "@/lib/hooks/use-form-values";
import { addressToValues, EMPTY_ADDRESS } from "@/lib/shop/address/values";

interface Props {
    addresses: Address[];
    errors?: FieldErrors
}

export default function BillingSection({addresses, errors}: Props) {
    const defaults = useDefaultAddresses(addresses);
    const {setCountry} = useCheckout();

    const [buyerType, setBuyerType] = useState<BuyerType>(defaults.buyerType);
    const [shipToDifferent, setShipToDifferent] = useState(defaults.shipToDifferent);
    const [notes, setNotes] = useState("");

    const billing = useFormValues(defaults.billing ? addressToValues(defaults.billing) : EMPTY_ADDRESS);
    const shipping = useFormValues(defaults.shipping ? addressToValues(defaults.shipping) : EMPTY_ADDRESS);

    const companyField = buyerType === "COMPANY" ? "required" : "hidden";
    const country = shipToDifferent ? shipping.values.country : billing.values.country;

    useEffect(() => {
        setCountry(country);
    }, [country, setCountry]);
    
    return(
        <Section title="Billing data">
            <FieldGroup>
                <BuyerTypeSelect 
                    value={buyerType} 
                    onValueChange={setBuyerType}
                />
                <AddressBlock
                    name="billing"
                    form={billing}
                    companyName={companyField}
                    taxId={companyField}
                    addresses={addresses}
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
                    form={shipping}
                    companyName="optional"
                    taxId="hidden"
                    addresses={addresses}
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