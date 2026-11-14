import { orders } from "../schema";
import { buildGenericWhere, createOrderBy } from "./generic";

const ordersSearchColumns = [orders.id, orders.email, orders.buyerType, orders.number, orders.status];

const ordersSortMap = {
    id: orders.id,
    createdAt: orders.createdAt,
    email: orders.email,
    number: orders.number,
    status: orders.status
};

export const buildOrdersSearchWhere = (filters: any) => buildGenericWhere(filters, {
    searchColumns: ordersSearchColumns,
    arrayMatches: {status: orders.status}
});

export const getOrdersOrderBy = (field?: string, order?: string) => createOrderBy(ordersSortMap, field, order);