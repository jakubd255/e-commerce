import { SelectField } from "@/components/kit/form/fields";
import { FieldGroup } from "@/components/kit/form/form";
import { NONE } from "@/components/kit/form/select-input";
import AddressFields, { FieldMode } from "@/components/settings/shipping-billing/address-fields";
import { Address } from "@/db/schema/addresses";
import { useFormValues } from "@/lib/hooks/use-form-values";
import { addressLabel, addressToValues, AddressValues, EMPTY_ADDRESS } from "@/lib/shop/address/values";
import { FieldErrors, scopeErrors } from "@/lib/validation/checkout";
import { useState } from "react";

interface Props {
    name: string;
    companyName?: FieldMode;
    taxId?: FieldMode;
    addresses: Address[];
    form: ReturnType<typeof useFormValues<AddressValues>>;
    errors?: FieldErrors;
}

export default function AddressBlock({name, companyName, taxId, addresses, form, errors}: Props) {
    const [selectedId, setSelectedId] = useState(NONE);
    
    const options = addresses.map(a => ({value: a.id, label: addressLabel(a)}));

    const handleSelect = (id: string) => {
        const selected = addresses.find(a => a.id === id);
        setSelectedId(id);
        form.replace(selected ? addressToValues(selected) : EMPTY_ADDRESS);
    }

    return(
        <FieldGroup>            
            <input 
                type="hidden" 
                name={name} 
                value={JSON.stringify(form.values)}
                hidden
            />
            <SelectField 
                label="Saved addresses" 
                options={options}
                emptyLabel="Enter new address"
                value={selectedId}
                onValueChange={handleSelect}
                className="w-full"
            />
            <AddressFields
                bind={form.bindValues}
                companyName={companyName}
                taxId={taxId}
                errors={scopeErrors(errors, name)}
            />
        </FieldGroup>
    );
}