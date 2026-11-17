"use client";

import Section from "@/components/kit/section";
import ShippingSelect from "./shipping-select";
import { useCheckout } from "./checkout-provider";
import PickupPointField from "./pickup-point-field";

export default function DeliverySection() {
    const {shippingOptions, shipping, setShippingId, currency, pickupPoint, setPickupPoint} = useCheckout();

    if(!shipping) return null;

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
                    {pickupPoint && <input type="hidden" name="pickupPointId" value={pickupPoint.id}/>}
                </div>
            )}
        </Section>
    );
}