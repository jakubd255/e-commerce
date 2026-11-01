"use client";

import addAddressAction from "@/actions/addresses/add-address";
import updateAddressAction from "@/actions/addresses/update-address";
import { SelectField, TextField } from "@/components/kit/form/fields";
import { FieldGroup, Form } from "@/components/kit/form/form";
import FormSubmitButton from "@/components/kit/form/form-submit-button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { AddressWithDefaults } from "@/db/schema/addresses";
import { useFormAction } from "@/lib/hooks/use-form-action";
import { useFormValues } from "@/lib/hooks/use-form-values";
import countryList from "country-list";
import { useRouter } from "next/navigation";

interface Props {
    address?: AddressWithDefaults;
}

export default function AddressForm({address}: Props) {
    const router = useRouter();
    
    const countries = countryList.getData().map(c => ({label: c.name, value: c.code}));

    const {values, bind, set} = useFormValues({
        isDefaultBilling: String(address?.isDefaultBilling ?? false),
        isDefaultShipping: String(address?.isDefaultShipping ?? false),
        firstName: address?.firstName ?? "",
        lastName: address?.lastName ?? "",
        phone: address?.phone ?? "",
        companyName: address?.companyName ?? "",
        taxId: address?.taxId ?? "",
        street: address?.street ?? "",
        addressLine2: address?.addressLine2 ?? "",
        country: address?.country ?? "",
        postalCode: address?.postalCode ?? "",
        city: address?.city ?? "",
        region: address?.region ?? ""
    });

    const onSuccess = () => router.push("/settings/shipping-billing");

    const [state, action, pending] = useFormAction(address ? updateAddressAction : addAddressAction, {onSuccess});

    return(
        <Form action={action}>
            <FieldGroup>
                <div className="flex gap-2">
                    <Checkbox 
                        id="isDefaultBilling" 
                        name="isDefaultBilling"
                        checked={values.isDefaultBilling == "true"}
                        onCheckedChange={checked => set("isDefaultBilling", String(checked.valueOf()))}
                    />
                    <Label htmlFor="isDefaultBilling">
                        Default billing address
                    </Label>
                </div>
                <div className="flex gap-2">
                    <Checkbox 
                        id="isDefaultShipping" 
                        name="isDefaultShipping"
                        checked={values.isDefaultShipping == "true"}
                        onCheckedChange={checked => set("isDefaultShipping", String(checked.valueOf()))}
                    />
                    <Label htmlFor="isDefaultShipping">
                        Default shipping address
                    </Label>
                </div>
                <TextField 
                    label="*First name" 
                    {...bind("firstName")}
                    errors={state?.errors?.firstName}
                />
                <TextField 
                    label="*Last name" 
                    {...bind("lastName")}
                    errors={state?.errors?.lastName}
                />
                <TextField 
                    label="*Phone" 
                    {...bind("phone")}
                    errors={state?.errors?.phone}
                />
                <TextField 
                    label="Company name" 
                    {...bind("companyName")}
                    errors={state?.errors?.companyName}
                />
                <TextField 
                    label="Tax Id" 
                    {...bind("taxId")}
                    errors={state?.errors?.taxId}
                />
                <TextField 
                    label="*Street and house number" 
                    {...bind("street")}
                    errors={state?.errors?.street}
                />
                <TextField 
                    label="Address line 2" 
                    {...bind("addressLine2")}
                    errors={state?.errors?.addressLine2}
                />
                <SelectField 
                    label="*Country" 
                    {...bind("country")}
                    options={countries} 
                    defaultValue={"PL"}
                    className="w-full"
                />
                <TextField 
                    label="*Postal code" 
                    {...bind("postalCode")}
                    errors={state?.errors?.postalCode}
                />
                <TextField 
                    label="*City" 
                    {...bind("city")}
                    errors={state?.errors?.city}
                />
                <TextField 
                    label="Region" 
                    {...bind("region")}
                    errors={state?.errors?.region}
                />
            </FieldGroup>
            <input type="hidden" name="id" value={address?.id} hidden/>
            <FormSubmitButton pending={pending}>
                {address ? "Update address" : "Add address"}
            </FormSubmitButton>
        </Form>
    );
}