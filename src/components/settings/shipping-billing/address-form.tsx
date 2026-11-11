"use client";

import addAddressAction from "@/actions/addresses/add-address";
import updateAddressAction from "@/actions/addresses/update-address";
import { CheckboxField } from "@/components/kit/form/fields";
import { FieldGroup, Form } from "@/components/kit/form/form";
import FormSubmitButton from "@/components/kit/form/form-submit-button";
import { AddressWithDefaults } from "@/db/schema/addresses";
import { useFormAction } from "@/lib/hooks/use-form-action";
import { useFormValues } from "@/lib/hooks/use-form-values";
import { useRouter } from "next/navigation";
import AddressFields from "./address-fields";

function Row({children}: {children: React.ReactNode}) {
    return <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">{children}</div>;
}

interface Props {
    address?: AddressWithDefaults;
}

export default function AddressForm({address}: Props) {
    const router = useRouter();
    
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
                <CheckboxField 
                    label="Default billing address" 
                    {...bind("isDefaultBilling")}
                />
                <CheckboxField 
                    label="Default shipping address" 
                    {...bind("isDefaultShipping")}
                />
            </FieldGroup>
            <FieldGroup>
                <AddressFields 
                    bind={bind} 
                    errors={state?.errors}
                />
            </FieldGroup>
            <input type="hidden" name="id" value={address?.id} hidden/>
            <FormSubmitButton pending={pending}>
                {address ? "Update address" : "Add address"}
            </FormSubmitButton>
        </Form>
    );
}