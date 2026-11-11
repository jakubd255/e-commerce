"use client";

import Section from "@/components/kit/section";
import PaymentSelect from "./payment-select";
import { useCheckout } from "./checkout-provider";

export default function PaymentSection() {
    const {paymentOptions, payment, setPaymentId, shipping} = useCheckout();

    if(shipping?.cod) return null;

    return(
        <Section title="Payment">
            <PaymentSelect
                options={paymentOptions}
                value={payment?.id}
                onValueChange={setPaymentId}
            />
        </Section>
    );
}