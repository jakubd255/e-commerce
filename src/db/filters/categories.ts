import { categories } from "../schema";
import { buildGenericWhere, createOrderBy } from "./generic";

const categorySearchColumns = [categories.name, categories.path];

const categorySortMap = {
    createdAt: categories.createdAt,
    name: categories.name,
    path: categories.path
};

export const buildCategorySearchWhere = (filters: any) => buildGenericWhere(filters, {
    searchColumns: categorySearchColumns
});

export const getCategoryOrderBy = (field?: string, order?: string) => createOrderBy(categorySortMap, field, order);