import { and, inArray, or, eq, like, sql, desc, asc } from "drizzle-orm";
import { categories, products } from "../schema";
import { buildGenericWhere, createOrderBy } from "./generic";
import db from "..";

export const inCategoryPath = (path: string) =>
    inArray(
        products.categoryId,
        db.select({ id: categories.id })
            .from(categories)
            .where(or(eq(categories.path, path), like(categories.path, `${path}/%`))),
    );

const categoryPathSql = sql`(select ${categories.path} from ${categories}
    where ${categories.id} = ${products.categoryId})`;

const productSearchColumns = [products.name];

const productsSortMap = {
    createdAt: products.createdAt,
    name: products.name
};

export const buildProductSearchWhere = (filters: any) => and(
    filters.search ? or(
        buildGenericWhere(filters, {searchColumns: productSearchColumns}),
        inCategoryPath(filters.search.toLowerCase())
    ): undefined,
    filters.categoryPath ? inCategoryPath(filters.categoryPath) : undefined
);

export const getProductOrderBy = (field?: string, order?: string) => {
    const dir = order === "desc" ? desc : asc;

    return [
        field === "category"
            ? dir(categoryPathSql)
            : createOrderBy(productsSortMap, field, order),
        asc(products.id)
    ];
}