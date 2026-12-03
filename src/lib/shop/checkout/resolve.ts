import { CheckoutFlow, resolveFlow } from "./flow";
import { getPaymentMethod } from "./payments/registry";
import { isOffsite, PaymentMethod } from "./payments/types";
import { shippingPrice } from "./rules";
import { PickupPoint } from "./shipping/pickup/types";
import { getShippingMethod } from "./shipping/registry";
import { ShippingMethod } from "./shipping/types";
import { CheckoutContext } from "./types";

interface Input {
    shippingMethodId: string;
    paymentMethodId?: string;
    pickupPointId?: string;
}

export interface CheckoutSelection {
    shipping: ShippingMethod;
    shippingPrice: number;
    payment?: PaymentMethod;
    pickupPoint: PickupPoint | null;
    flow: CheckoutFlow;
}

export type FieldErrors = Record<string, string[]>;
type Result = {ok: true; value: CheckoutSelection} | {ok: false; errors: FieldErrors};

const fail = (field: string, message: string): Result => ({ok: false, errors: {[field]: [message]}});

export const resolveCheckoutSelection = async (input: Input, ctx: CheckoutContext): Promise<Result> => {
    const shipping = getShippingMethod(input.shippingMethodId);
    const price = shipping ? shippingPrice(shipping, ctx) : null;
    if(!shipping || price === null) {
        return fail("shippingMethodId", "Invalid shipping method");
    }

    let payment: PaymentMethod | undefined;
    if(!shipping.cod) {
        payment = input.paymentMethodId ? getPaymentMethod(input.paymentMethodId) : undefined;
        if(!payment || !payment.currencies.includes(ctx.currency)) {
            return fail("paymentMethodId", "Invalid payment method");
        }
    }

    let pickupPoint: PickupPoint | null = null;
    if(shipping.destination === "PICKUP_POINT") {
        pickupPoint = input.pickupPointId && shipping.pickup ? await shipping.pickup.getById(input.pickupPointId) : null;
        if(!pickupPoint || pickupPoint.country !== ctx.country) {
            return fail("pickupPointId", "Select a pickup point");
        }
    }

    const flow = resolveFlow(shipping, payment && {offsite: isOffsite(payment)});

    return {
        ok: true, 
        value: {
            shipping, 
            shippingPrice: price, 
            payment, 
            pickupPoint, 
            flow
        }
    }
}