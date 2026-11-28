import { parseProductParams } from "@/app/(admin)/admin/products/params";
import db from "..";
import { products, productVariants } from "../schema";
import { eq, and, asc } from "drizzle-orm";
import { buildProductSearchWhere, getProductOrderBy } from "../filters/products";
import { withSummary } from "@/lib/shop/products/summary";
import { countTableRows } from "../filters/generic";
import { Executor, first, newId, one, pageOf } from "../utils/helpers";
import { ProductCreate, ProductUpdate } from "../schema/products";
import { ProductInput } from "@/lib/validation/product";
import { StoredFile } from "@/lib/upload/manifest";
import { adjustVariantStock, createProductVariants, updateProductVariants } from "./variants";
import { DbConstraintError } from "../utils/errors";
import { CONSTRAINTS } from "../utils/errors/constraints";

export const createProduct = async (data: ProductCreate, exec: Executor = db) => {
    const id = newId();
    
    return one(await exec
        .insert(products)
        .values({id, ...data})
        .returning());
}

export const createProductAggregate = async (input: ProductInput, images: StoredFile[]) => {
    const {variants, ...data} = input;

    return await db.transaction(async tx => {
        const product = await createProduct({...data, images}, tx);
        await createProductVariants(tx, product.id, product.slug, variants);
        return product;
    });
}

const productWith = {
    variants: {orderBy: [asc(productVariants.position), asc(productVariants.id)]},
    category: true as const
}

export const getProductById = async (id: string, exec: Executor = db) => {
    const product = await exec.query.products.findFirst({
        with: productWith,
        where: eq(products.id, id)
    });
    if(!product) return null;
    return withSummary(product);
}

export const getProductBySlug = async (slug: string, exec: Executor = db) => {
    const product = await exec.query.products.findFirst({
        with: productWith,
        where: eq(products.slug, slug)
    });
    if(!product) return null;
    return withSummary(product);
}

export const getProducts = async (params: ReturnType<typeof parseProductParams>, scope: "public" | "all" = "public") => {
    const where = and(buildProductSearchWhere(params), scope === "public" ? eq(products.active, true) : undefined);

    const rows = await db.query.products.findMany({
        with: productWith,
        where: where,
        ...pageOf(params),
        orderBy: getProductOrderBy(params.sortField, params.sortOrder),
    });

    const total = await countTableRows(db, products, where);
    
    return {rows: rows.map(withSummary), total};
}

export const updateProduct = async (id: string, data: ProductUpdate, exec: Executor = db) => {
    return first(await exec
        .update(products)
        .set({...data})
        .where(eq(products.id, id))
        .returning());
}

export const updateProductAggregate = async (id: string, input: ProductInput, images: StoredFile[]) => {
    const {variants, ...data} = input;

    return await db.transaction(async tx => {
        const product = await updateProduct(id, {...data, images}, tx);
        if(!product) return null;

        await updateProductVariants(tx, product.id, product.slug, variants);
        return product;
    });
}

export const adjustProductStockAggregate = async (productId: string, items: {variantId: string; delta: number}[]) => {
    return await db.transaction(async tx => {
        for(const {variantId, delta} of items) {
            const updated = await adjustVariantStock(productId, variantId, delta, tx);
            if(!updated) throw new DbConstraintError("foreign_key", CONSTRAINTS.variantsStockNotFound);
        }
    });
}

export const updateProductActive = async (id: string, active: boolean, exec: Executor = db) => {
    return updateProduct(id, {active}, exec);
}

export const deleteProductById = async (id: string, exec: Executor = db) => {
    return first(await exec
        .delete(products)
        .where(eq(products.id, id))
        .returning());
}