import type { OrderStatus } from "./status";

export const ordersUrl = (statuses: readonly OrderStatus[]) => {
    const params = new URLSearchParams();
    statuses.forEach(s => params.append("status", s));
    return `/admin/orders?${params}`;
}