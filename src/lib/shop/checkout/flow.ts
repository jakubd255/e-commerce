import type { OrderStatus } from "@/lib/shop/orders/status";

export interface CheckoutFlow {
    initialStatus: Extract<OrderStatus, "PENDING_PAYMENT" | "PLACED">;
    redirectsToPayment: boolean;
}

export const resolveFlow = (shipping: {cod: boolean}, payment?: {offsite: boolean}): CheckoutFlow => {
    if(shipping.cod) return {
        initialStatus: "PLACED", 
        redirectsToPayment: false
    }
    return {
        initialStatus: "PENDING_PAYMENT", 
        redirectsToPayment: payment?.offsite ?? false
    }
}