export const ORDER_STATUSES = [
    "PENDING_PAYMENT", 
    "PLACED", "PAID", 
    "SHIPPED", 
    "DELIVERED", 
    "CANCELLED",
    "RETURNED"
] as const;

export type OrderStatus = typeof ORDER_STATUSES[number];
export type Actor = "system" | "admin";
export type CancelReason = "expired" | "cancelled" | "payment_failed";

type Transition = {
    from: readonly OrderStatus[];
    adminFrom?: readonly OrderStatus[];
    restock?: "always" | "choice";
    stamp?: "paidAt" | "shippedAt";
}

export const TRANSITIONS: Partial<Record<OrderStatus, Transition>> = {
    PAID:      {
        from: ["PENDING_PAYMENT", "PLACED"],
        stamp: "paidAt"
    },
    SHIPPED:   {
        from: ["PAID"],
        stamp: "shippedAt"
    },
    DELIVERED: {
        from: ["SHIPPED"]
    },
    CANCELLED: {
        from: ["PENDING_PAYMENT"], 
        adminFrom: ["PLACED", "PAID"], 
        restock: "always"
    },
    RETURNED: {
        from: [], 
        adminFrom: ["DELIVERED"],
        restock: "choice"
    }
}

export const allowedFrom = (to: OrderStatus, actor: Actor): readonly OrderStatus[] => {
    const t = TRANSITIONS[to];
    if(!t) return [];
    return actor === "admin" ? [...t.from, ...(t.adminFrom ?? [])] : t.from;
}

export const nextStatuses = (current: OrderStatus, actor: Actor = "admin") =>
    ORDER_STATUSES.filter(to => allowedFrom(to, actor).includes(current));

export const STATUS_LABELS: Record<OrderStatus, string> = {
    PENDING_PAYMENT: "Pending payment",
    PLACED: "Placed",
    PAID: "Paid",
    SHIPPED: "Shipped",
    DELIVERED: "Delivered",
    CANCELLED: "Cancelled",
    RETURNED: "Returned"
}

export const STATUS_VARIANTS: Record<OrderStatus, "default" | "secondary" | "destructive" | "outline"> = {
    PENDING_PAYMENT: "outline",
    PLACED: "secondary",
    PAID: "default",
    SHIPPED: "default",
    DELIVERED: "secondary",
    CANCELLED: "destructive",
    RETURNED: "outline"
}