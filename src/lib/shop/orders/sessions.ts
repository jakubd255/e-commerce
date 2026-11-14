import { Order } from "@/db/schema/orders";
import { PaymentMethod } from "../checkout/payments/types";
import { absoluteUrl, checkoutSuccessUrl, orderUrl } from "./sign";
import { getStripe } from "../checkout/payments/providers/stripe";
import Stripe from "stripe";

type AllowedTypes = Stripe.Checkout.SessionCreateParams["allowed_payment_method_types"];
export const createOrderCheckoutSession = (order: Order, payment: PaymentMethod, ttlMs: number) =>
    getStripe().checkout.sessions.create({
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
        success_url: absoluteUrl(checkoutSuccessUrl(order.id)),
        cancel_url: absoluteUrl(orderUrl(order.id))
    }, {
        idempotencyKey: `checkout-${order.id}-${payment.id}`
    });