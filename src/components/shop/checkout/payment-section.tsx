"use client";

import Section from "@/components/kit/section";
import PaymentSelect from "./payment-select";
import { useCheckout } from "./checkout-provider";
import OptionNote from "./option-note";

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
            {payment?.instructions && (
                <OptionNote>
                    {payment.instructions}
                </OptionNote>
            )}
        </Section>
    );
}