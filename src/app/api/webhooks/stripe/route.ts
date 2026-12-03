import { getStripe } from "@/lib/shop/checkout/payments/providers/stripe";
import { cancelOrder, markOrderPaid, syncStripeRefund } from "@/lib/shop/orders/service";
import Stripe from "stripe";

export async function POST(req: Request) {
    const body = await req.text();
    const signature = req.headers.get("stripe-signature");
    if(!signature) return new Response("Missing signature", {status: 400});

    let event: Stripe.Event;
    try {
        event = getStripe().webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET!);
    } 
    catch {
        return new Response("Invalid signature", {status: 400});
    }

    switch(event.type) {
        case "checkout.session.completed":
        case "checkout.session.async_payment_succeeded": {
            const session = event.data.object as Stripe.Checkout.Session;
            const orderId = session.metadata?.orderId;
            const paymentIntentId = typeof session.payment_intent === "string" ? session.payment_intent : null;
            if(orderId && session.payment_status === "paid") {
                await markOrderPaid(orderId, session.id, paymentIntentId);
            }
            break;
        }
        case "checkout.session.async_payment_failed":
        case "checkout.session.expired": {
            const session = event.data.object as Stripe.Checkout.Session;
            const orderId = session.metadata?.orderId;
            if(orderId) {
                const reason = event.type === "checkout.session.expired" ? "expired" : "payment_failed";
                await cancelOrder(orderId, reason, {sessionId: session.id});
            }
            break;
        }
        case "charge.refunded": {
            const charge = event.data.object as Stripe.Charge;
            const pi = typeof charge.payment_intent === "string" ? charge.payment_intent : charge.payment_intent?.id;
            if(pi) await syncStripeRefund(pi, charge.amount_refunded);
            break;
        }
    }

    return new Response(null, {status: 200});
}