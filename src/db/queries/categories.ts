import { eq } from "drizzle-orm"
import db from ".."
import { categories } from "../schema/categories"
import { parseCategoryParams } from "@/app/(admin)/admin/categories/params";
import { buildCategorySearchWhere, getCategoryOrderBy } from "../filters/categories";
import { generateIdFromEntropySize } from "lucia";

export const createCategory = async (name: string, slug: string, parentId?: string | null) => {
    const id = generateIdFromEntropySize(10);
    
    const path = await createPath(slug, parentId);
    if(!path) return null;

    const [res] = await db
        .insert(categories)
        .values({id, name, path, parentId})
        .returning();
    return res;
}

const createPath = async (slug: string, parentId?: string | null) => {
    if(!parentId || ["null", "__none__", ""].includes(parentId)) {
        return slug;
    }
  
    const parent = await getCategoryById(parentId);
    if(!parent) return null;
    return `${parent.path}/${slug}`;
}

const getCategoryById = async (id: string) => {
    return await db.query.categories.findFirst({where: eq(categories.id, id)});
}

export const getCategories = async () => {
    return await db.query.categories.findMany();
}

export const deleteCategoryById = async (id: string) => {
    return await db
        .delete(categories)
        .where(eq(categories.id, id))
        .returning();
}

export const getCategoriesAdmin = async (parsedParams: ReturnType<typeof parseCategoryParams>) => {
    return await db.query.categories.findMany({
        where: buildCategorySearchWhere(parsedParams),
        orderBy: getCategoryOrderBy(parsedParams.sortField, parsedParams.sortOrder),
    });
}