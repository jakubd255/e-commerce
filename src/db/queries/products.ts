import { parseProductParams } from "@/app/(admin)/admin/products/params";
import db from "..";
import { products, productVariants } from "../schema";
import { eq, and, asc } from "drizzle-orm";
import { buildProductSearchWhere, getProductOrderBy } from "../filters/products";
import { ProductData } from "@/lib/validation/product";
import { generateIdFromEntropySize } from "lucia";
import { summarizeVariants } from "@/lib/shop/products/summary";
import { countTableRows } from "../filters/generic";
import { StoredFile } from "@/lib/upload/manifest";
import { insertVariants, syncVariants } from "./variants";

export const createProduct = async (input: ProductData, images: StoredFile[]) => {
    const id = generateIdFromEntropySize(10);
    const {variants, ...product} = input;

    await db.transaction(async tx => {
        const [created] = await tx
            .insert(products)
            .values({id, images, ...product})
            .returning({id: products.id});

        await insertVariants(tx, created.id, input.slug, variants);

        return created.id;
    });
}

const productWith = {
    variants: {orderBy: [asc(productVariants.position), asc(productVariants.id)]},
    category: true as const
};

export const getProductById = async (id: string) => {
    const product = await db.query.products.findFirst({
        with: productWith,
        where: eq(products.id, id)
    });
    if(!product) return null;

    return {
        ...product,
        ...summarizeVariants(product?.variants ?? [])
    };
}

export const getProductBySlug = async (slug: string) => {
    const product = await db.query.products.findFirst({
        with: productWith,
        where: eq(products.slug, slug)
    });
    if(!product) return null;
    
    return {
        ...product,
        ...summarizeVariants(product?.variants ?? [])
    };
}

export const updateProduct = async (id: string, input: ProductData, images: StoredFile[]) => {
    const {variants, ...product} = input;

    await db.transaction(async tx => {
        const [updated] = await tx
            .update(products)
            .set({images, ...product})
            .where(eq(products.id, id))
            .returning({id: products.id});
        if(!updated) return null;

        await syncVariants(tx, id, product.slug, variants);

        return updated.id;
    });
}

export const updateProductActive = async (id: string, active: boolean) => {
    const [updated] = await db
        .update(products)
        .set({active})
        .where(eq(products.id, id))
        .returning();
    return updated;
}

export const deleteProductById = async (id: string) => {
    return await db
        .delete(products)
        .where(eq(products.id, id))
        .returning();
}

type Scope = "public" | "all";

const buildWhere = (params: ReturnType<typeof parseProductParams>, visibility: Scope) => {
    return and(buildProductSearchWhere(params), visibility === "public" ? eq(products.active, true) : undefined);
}

export const getProducts = async (parsedParams: ReturnType<typeof parseProductParams>, scope: Scope = "public") => {
    const rows = await db.query.products.findMany({
        with: productWith,
        where: buildWhere(parsedParams, scope),
        orderBy: getProductOrderBy(parsedParams.sortField, parsedParams.sortOrder),
    });
    
    return rows.map((product) => ({
        ...product,
        ...summarizeVariants(product.variants)
    }));
}

export const countProducts = (params: ReturnType<typeof parseProductParams>, visibility: Scope = "public") => {
    return countTableRows(db, products, buildWhere(params, visibility));
}

export type ProductListItem = Awaited<ReturnType<typeof getProducts>>[number];