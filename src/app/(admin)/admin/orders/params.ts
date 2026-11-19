import { CommonSearchParams, parseBaseParams } from "@/db/filters/generic";
import { OrderStatus } from "@/lib/shop/orders/status";

export interface OrdersSearchParams extends CommonSearchParams {
    status?: OrderStatus | OrderStatus[];
}

export const parseOrderParams = (params: OrdersSearchParams) => ({
    ...parseBaseParams(params),
    status: params.status ? (Array.isArray(params.status) ? params.status : [params.status]) : undefined,
    sortField: params.sortField || "createdAt",
    sortOrder: params.sortOrder || "desc"
});