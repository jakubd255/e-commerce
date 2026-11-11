import { Order } from "@/db/schema/orders";
import { PaymentMethod } from "../checkout/payments/types";
import { stripe } from "../checkout/payments/providers/stripe";

type AllowedTypes = NonNullable<Parameters<typeof stripe.checkout.sessions.create>[0]>["allowed_payment_method_types"];

export const createOrderCheckoutSession = (order: Order, payment: PaymentMethod, ttlMs: number) =>
    stripe.checkout.sessions.create({
        mode: "payment",
        customer_email: order.email,
        client_reference_id: order.id,
        metadata: {
            orderId: order.id
        },
        allowed_payment_method_types: payment.providerMethodTypes as AllowedTypes,
        expires_at: Math.floor((Date.now() + ttlMs) / 1000),
        line_items: [{
            quantity: 1,
            price_data: {
                currency: order.currency.toLowerCase(),
                unit_amount: order.total,
                product_data: {name: `Order #${order.number}`}
            }
        }],
        success_url: `${process.env.APP_URL}/checkout/success?order_id=${order.id}`, //TODO: Redirecting for unlogged - with token
        cancel_url: `${process.env.APP_URL}/orders/${order.id}`
    }, {
        idempotencyKey: `checkout-${order.id}-${payment.id}`
    });