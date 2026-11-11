"use client";

import Section from "@/components/kit/section";
import ShippingSelect from "./shipping-select";
import { useCheckout } from "./checkout-provider";

export default function DeliverySection() {
    const {shippingOptions, shipping, setShippingId, currency} = useCheckout();

    if(!shipping) return null;

    return(
        <Section title="Delivery">
            <ShippingSelect
                options={shippingOptions}
                value={shipping?.id}
                onValueChange={setShippingId}
                currency={currency}
            />
        </Section>
    );
}