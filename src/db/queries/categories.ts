import { eq } from "drizzle-orm"
import db from ".."
import { categories } from "../schema/categories"
import { parseCategoryParams } from "@/app/(admin)/admin/categories/params";
import { buildCategorySearchWhere, getCategoryOrderBy } from "../filters/categories";
import { Executor, first, newId, one } from "../utils/helpers";
import { buildCategoryPath, normalizeParentId } from "@/lib/shop/categories/path";
import { DbConstraintError } from "../utils/errors";
import { CONSTRAINTS } from "../utils/errors/constraints";

export const createCategory = async (name: string, path: string, parentId?: string | null, exec: Executor = db) => {
    const id = newId();

    return one(await exec
        .insert(categories)
        .values({id, name, path, parentId})
        .returning());
}

export const createCategoryAggregate = async (name: string, slug: string, parentId?: string | null) => {
    return await db.transaction(async tx => {
        let parentPath: string | null = null;

        const normalizedParentId = normalizeParentId(parentId);
        if(normalizedParentId) {
            const parent = await getCategoryById(normalizedParentId, tx);
            if(!parent) throw new DbConstraintError("foreign_key", CONSTRAINTS.categoriesParentFk);
            parentPath = parent.path;
        }

        const path = buildCategoryPath(slug, parentPath);
        console.log({path, parentPath, parentId});

        return createCategory(name, path, normalizedParentId, tx);
    });
}

const getCategoryById = async (id: string, exec: Executor = db) => {
    return await exec.query.categories.findFirst({
        where: eq(categories.id, id)
    }) ?? null;
}

export const getCategories = async (exec: Executor = db) => {
    return await exec.query.categories.findMany();
}

export const getCategoriesAdmin = async (params: ReturnType<typeof parseCategoryParams>) => {
    return await db.query.categories.findMany({
        where: buildCategorySearchWhere(params),
        orderBy: getCategoryOrderBy(params.sortField, params.sortOrder),
    });
}

export const deleteCategoryById = async (id: string, exec: Executor = db) => {
    return first(await exec
        .delete(categories)
        .where(eq(categories.id, id))
        .returning());
}