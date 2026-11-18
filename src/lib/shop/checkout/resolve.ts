import { CheckoutFlow, resolveFlow } from "./flow";
import { getPaymentMethod } from "./payments/registry";
import { PaymentMethod } from "./payments/types";
import { PickupPoint } from "./shipping/pickup/types";
import { getShippingMethod } from "./shipping/registry";
import { ShippingMethod } from "./shipping/types";
import { CheckoutContext } from "./types";

export type FieldErrors = Record<string, string[]>;

export interface CheckoutSelection {
    shipping: ShippingMethod;
    payment?: PaymentMethod;
    pickupPoint: PickupPoint | null;
    flow: CheckoutFlow;
}

interface Input {
    shippingMethodId: string;
    paymentMethodId?: string;
    pickupPointId?: string;
}

type Result = | {ok: true; value: CheckoutSelection} | {ok: false; errors: FieldErrors};

const fail = (field: string, message: string): Result => ({ok: false, errors: {[field]: [message]}});

export const resolveCheckoutSelection = async (input: Input, ctx: CheckoutContext): Promise<Result> => {
    const shipping = getShippingMethod(input.shippingMethodId);
    if(!shipping || !shipping.isAvailable(ctx)) {
        return fail("shippingMethodId", "Invalid shipping method");
    }

    let payment: PaymentMethod | undefined;
    if(!shipping.cod) {
        payment = input.paymentMethodId ? getPaymentMethod(input.paymentMethodId) : undefined;
        if(!payment || !payment.isAvailable(ctx)) {
            return fail("paymentMethodId", "Invalid payment method");
        }
    }

    let pickupPoint: PickupPoint | null = null;
    if(shipping.destination === "PICKUP_POINT") {
        pickupPoint = input.pickupPointId && shipping.pickup
            ? await shipping.pickup.getById(input.pickupPointId)
            : null;
        if(!pickupPoint) return fail("pickupPointId", "Select a pickup point");
    }

    const flow = resolveFlow(shipping, payment && {offsite: payment.provider !== "manual"});

    return {ok: true, value: {shipping, payment, pickupPoint, flow}};
}