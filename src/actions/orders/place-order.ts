"use server";

import { getCartItemsByCartId } from "@/db/queries/cart-items";
import { updateOrder } from "@/db/queries/orders";
import { withDbErrors } from "@/db/utils/errors";
import { orderDbErrors } from "@/db/utils/errors/orders";
import { validateRequest } from "@/lib/auth/session";
import { getCurrentCart } from "@/lib/shop/cart/current";
import { countTotal } from "@/lib/shop/cart/total";
import { resolveCheckoutSelection } from "@/lib/shop/checkout/resolve";
import { SHOP_CURRENCY } from "@/lib/shop/config";
import { placeOrder } from "@/lib/shop/orders/service";
import { createOrderCheckoutSession } from "@/lib/shop/orders/session";
import { actionFailure } from "@/lib/utils/action-result";
import { parseFormData } from "@/lib/utils/form-data-parser";
import { checkoutSchema } from "@/lib/validation/checkout";
import { redirect } from "next/navigation";

const STRIPE_SESSION_MS = 30 * 60 * 1000;
const ORDER_EXPIRES_MS = 45 * 60 * 1000;

export default async function placeOrderAction(_: unknown, data: FormData) {
    const validationResult = parseFormData(checkoutSchema, data);
    if(!validationResult.success) {
        const rawData = validationResult.rawData;
        return actionFailure(validationResult.errors).data(rawData).build();
    }

    const {user} = await validateRequest();
    const cart = await getCurrentCart(user?.id);
    const items = cart ? (await getCartItemsByCartId(cart.id)) : [];

    if(!cart || !items) {
        return actionFailure({shippingMethodId: ["Missing cart items"]}).build();
    }

    const form = validationResult.data;

    const selection = await resolveCheckoutSelection(form, {
        country: form.shipping.country,
        subtotal: countTotal(items),
        currency: SHOP_CURRENCY
    });
    if(!selection.ok) {
        return actionFailure(selection.errors).build();
    }
    const {shipping, payment, pickupPoint, flow} = selection.value;

    const expirationTime = payment?.expiresInMs ?? ORDER_EXPIRES_MS;
    const expiresAt = new Date(Date.now() + expirationTime)

    const result = await withDbErrors(() => placeOrder({
        userId: user?.id ?? null,
        email: form.email,
        buyerType: form.buyerType,
        billingAddress: form.billing,
        shippingAddress: form.shipping,
        notes: form.orderNotes ?? null,
        shippingMethodId: shipping.id,
        pickupPoint,
        paymentMethodId: payment?.id ?? null,
        status: payment ? "PENDING_PAYMENT" : "PLACED",
        expiresAt
    }, cart.id), orderDbErrors);

    if(!result.ok) {
        return actionFailure().message(result.error).build();
    }

    const order = result.value;

    if(!flow.redirectsToPayment) {
        redirect(`/checkout/success?order_id=${order.id}`);
    }

    let url: string;
    try {
        const session = await createOrderCheckoutSession(order, payment!, STRIPE_SESSION_MS);
        await updateOrder({stripeSessionId: session.id}, order.id);
        url = session.url!;
    }
    catch(e) {
        console.error(e);
        redirect(`/orders/${order.id}?payment=failed`);
    }

    return redirect(url);
}