import { parseProductParams } from "@/app/(admin)/admin/products/params";
import db from "..";
import { products, productVariants } from "../schema";
import { eq, and } from "drizzle-orm";
import { buildProductSearchWhere, getProductOrderBy } from "../filters/products";
import { assignSkus } from "../../lib/shop/products/sku";
import { ProductData } from "@/lib/validation/product";
import { generateIdFromEntropySize } from "lucia";
import { summarizeVariants } from "@/lib/shop/products/summary";
import { countTableRows } from "../filters/generic";
import { StoredFile } from "@/lib/upload/manifest";

export const createProduct = async (input: ProductData, images: StoredFile[]) => {
    const id = generateIdFromEntropySize(10);
    const {variants, ...product} = input;

    await db.transaction(async tx => {
        const [created] = await tx
            .insert(products)
            .values({id, images, ...product})
            .returning({id: products.id});

        await tx.insert(productVariants).values(
            assignSkus(product.slug, variants).map((v, position) => ({
                ...v,
                id: generateIdFromEntropySize(10),
                productId: created.id,
                position
            }))
        );

        return created.id;
    });
}

type Scope = "public" | "all";

const buildWhere = (params: ReturnType<typeof parseProductParams>, visibility: Scope) => {
    return and(buildProductSearchWhere(params), visibility === "public" ? eq(products.active, true) : undefined);
}

export const getProducts = async (parsedParams: ReturnType<typeof parseProductParams>, scope: Scope = "public") => {
    const rows = await db.query.products.findMany({
        with: {
            variants: true,
            category: true
        },
        where: buildWhere(parsedParams, scope),
        orderBy: getProductOrderBy(parsedParams.sortField, parsedParams.sortOrder),
    });
    
    return rows.map(({variants, ...product}) => ({
        ...product,
        ...summarizeVariants(variants),
    }));
}

export const countProducts = (params: ReturnType<typeof parseProductParams>, visibility: Scope = "public") => {
    return countTableRows(db, products, buildWhere(params, visibility));
}

export type ProductListItem = Awaited<ReturnType<typeof getProducts>>[number];