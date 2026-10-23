import { products } from "../schema";
import { buildGenericWhere, createOrderBy } from "./generic";

const productSearchColumns = [products.name];

const productsSortMap = {
    createdAt: products.createdAt,
    name: products.name
};

export const buildProductSearchWhere = (filters: any) => buildGenericWhere(filters, {
    searchColumns: productSearchColumns
});

export const getProductOrderBy = (field?: string, order?: string) => createOrderBy(productsSortMap, field, order);