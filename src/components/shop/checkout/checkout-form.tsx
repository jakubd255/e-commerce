"use client";

import { Form } from "@/components/kit/form/form";
import { Address } from "@/db/schema/addresses";
import { useCheckout } from "./checkout-provider";
import ContactSection from "./contact-section";
import BillingSection from "./billing-section";
import DeliverySection from "./delivery-section";
import PaymentSection from "./payment-section";
import FormSubmitButton from "@/components/kit/form/form-submit-button";
import placeOrderAction from "@/actions/orders/place-order";
import { useFormAction } from "@/lib/hooks/use-form-action";
import { resolveFlow } from "@/lib/shop/checkout/flow";

interface CheckoutFormProps {
    addresses: Address[];
}

export default function CheckoutForm({addresses}: CheckoutFormProps) {
    const {shipping, payment} = useCheckout();
    const flow = shipping ? resolveFlow(shipping, payment) : null;

    const [state, action, pending] = useFormAction(placeOrderAction);

    if(!shipping) {
        return(
            <p>We don't ship to this country yet.</p>
        );
    }

    return(
        <Form action={action} className="w-full">
            <ContactSection errors={state?.errors}/>
            <BillingSection addresses={addresses} errors={state?.errors}/>
            <DeliverySection/>
            <PaymentSection/>
            <FormSubmitButton pending={pending}>
                {flow?.redirectsToPayment ? "Go to payment" : "Place an order"}
            </FormSubmitButton>
        </Form>
    );
}