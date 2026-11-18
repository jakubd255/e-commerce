import type { OrderStatus } from "@/lib/shop/orders/status";

export interface CheckoutFlow {
    initialStatus: Extract<OrderStatus, "PENDING_PAYMENT" | "PLACED">;
    redirectsToPayment: boolean;
    submitLabel: string;
}

export const resolveFlow = (shipping: {cod: boolean}, payment?: {offsite: boolean}): CheckoutFlow => {
    if(shipping.cod) {
        return {
            initialStatus: "PLACED", 
            redirectsToPayment: false,
            submitLabel: "Place order",
        }
    }
    else if(payment?.offsite) {
        return {
            initialStatus: "PENDING_PAYMENT",
            redirectsToPayment: true,
            submitLabel: "Go to payment"
        };
    }
    return {
        initialStatus: "PENDING_PAYMENT", 
        redirectsToPayment: payment?.offsite ?? false,
        submitLabel: "Place order",
    }
}