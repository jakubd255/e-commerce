import Stripe from "stripe";
import type { PaymentProvider } from "./types";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

type AllowedTypes = Stripe.Checkout.SessionCreateParams["allowed_payment_method_types"];

export const stripeProvider: PaymentProvider = {
    async createPayment({order, method, successUrl, cancelUrl}) {
        const session = await stripe.checkout.sessions.create({
            mode: "payment",
            allowed_payment_method_types: method.providerMethodTypes as AllowedTypes,
            line_items: [{
                quantity: 1,
                price_data: {
                    currency: order.currency.toLowerCase(),
                    unit_amount: order.total,
                    product_data: {name: `Order ${order.number}`}
                }
            }],
            customer_email: order.email,
            client_reference_id: order.id,
            metadata: {orderId: order.id},
            success_url: successUrl,
            cancel_url: cancelUrl
        }, {
            idempotencyKey: `checkout-${order.id}-${method.id}`
        });

        return {redirectUrl: session.url!, externalId: session.id};
    }
}