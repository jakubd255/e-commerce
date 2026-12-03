"use client";

import Section from "@/components/kit/section";
import ShippingSelect from "./shipping-select";
import { useCheckout } from "./checkout-provider";
import PickupPointField from "./pickup-point-field";
import { FieldErrors } from "@/lib/validation/checkout";
import FormSubmitError from "@/components/kit/form/form-submit-error";
import OptionNote from "./option-note";

interface Props {
    errors?: FieldErrors;
}

export default function DeliverySection({errors}: Props) {
    const {shippingOptions, shipping, setShippingId, currency, pickupPoint, setPickupPoint} = useCheckout();

    if(!shipping) return(
        <Section title="Delivery">
            <OptionNote>
                We don't ship to this country yet.
            </OptionNote>
        </Section>
    );

    return(
        <Section title="Delivery">
            <ShippingSelect
                options={shippingOptions}
                value={shipping?.id}
                onValueChange={setShippingId}
                currency={currency}
            />
            {shipping.destination === "PICKUP_POINT" && (
                <div className="mt-4 space-y-2">
                    <PickupPointField
                        points={shipping.pickupPoints ?? []}
                        value={pickupPoint}
                        onChange={setPickupPoint}
                    />
                    <FormSubmitError errors={errors?.pickupPointId}/>
                    {pickupPoint && <input type="hidden" name="pickupPointId" value={pickupPoint.id}/>}
                </div>
            )}
            {shipping?.instructions && (
                <OptionNote>
                    {shipping.instructions}
                </OptionNote>
            )}
        </Section>
    );
}