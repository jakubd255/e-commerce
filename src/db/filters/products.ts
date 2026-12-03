import { and, inArray, or, eq, like, sql, desc, asc, exists, gte, lte, min } from "drizzle-orm";
import { categories, products, productVariants } from "../schema";
import { buildGenericWhere, createOrderBy } from "./generic";
import db from "..";

export const inCategoryPath = (path: string) => inArray(
    products.categoryId,
    db.select({id: categories.id})
        .from(categories)
        .where(or(eq(categories.path, path), like(categories.path, `${path}/%`)))
);

const priceMinSql = sql`${
    db.select({value: min(productVariants.price)})
        .from(productVariants)
        .where(eq(productVariants.productId, products.id))
}`;

const categoryPathSql = sql`${
    db.select({value: categories.path})
        .from(categories)
        .where(eq(categories.id, products.categoryId))
}`;

const hasVariantPriceBetween = (from?: number, to?: number) => exists(
    db.select({one: sql`1`})
        .from(productVariants)
        .where(and(
            eq(productVariants.productId, products.id),
            from !== undefined ? gte(productVariants.price, from) : undefined,
            to !== undefined ? lte(productVariants.price, to) : undefined
        ))
);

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
    filters.categoryPath 
        ? inCategoryPath(filters.categoryPath)
        : undefined,
    filters.priceFrom !== undefined || filters.priceTo !== undefined
        ? hasVariantPriceBetween(filters.priceFrom, filters.priceTo)
        : undefined
);

export const getProductOrderBy = (field?: string, order?: string) => {
    const dir = order === "desc" ? desc : asc;

    return [
        field === "category" ? dir(categoryPathSql)
        : field === "price" ? sql`${priceMinSql} ${sql.raw(order === "desc" ? "desc" : "asc")} nulls last`
        : createOrderBy(productsSortMap, field, order),
        asc(products.id)
    ];
}