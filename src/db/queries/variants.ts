import { productVariants } from "../schema";
import { and, eq, inArray, sql } from "drizzle-orm";
import { Executor, first, newId, Tx } from "../utils/helpers";
import db from "@/db";
import { VariantCreate, VariantInput, VariantUpdate } from "../schema/variants";
import { assignSkus } from "@/lib/shop/products/sku";
import { createPriceHistoryEntries } from "./price-history";
import { planVariantSync } from "@/lib/shop/products/sync-plan";

export const createVariants = async (rows: VariantCreate[], exec: Executor = db) => {
    if(!rows.length) return [];
    return await exec
        .insert(productVariants)
        .values(rows.map(r => ({id: newId(), ...r})))
        .returning();
}

export const createProductVariants = async (tx: Tx, productId: string, slug: string, items: VariantInput[], takenSkus: string[] = []) => {
    if(!items.length) return;

    const rows = assignSkus(slug, items, takenSkus).map(v => ({...v, productId}));
    const created = await createVariants(rows, tx);

    await createPriceHistoryEntries(created.map(v => ({variantId: v.id, price: v.price})), tx);
}

export const getVariantsByProductId = async (productId: string, exec: Executor = db) => {
    return await exec
        .select({
            id: productVariants.id,
            options: productVariants.options,
            price: productVariants.price,
            sku: productVariants.sku
        })
        .from(productVariants)
        .where(eq(productVariants.productId, productId));
}

export const updateVariant = async (id: string, data: VariantUpdate, exec: Executor = db) => {
    return first(await exec
        .update(productVariants)
        .set(data)
        .where(eq(productVariants.id, id))
        .returning());
}

export const restockVariant = async (variantId: string, quantity: number, exec: Executor = db) => {
    return first(await exec
        .update(productVariants)
        .set({stock: sql`${productVariants.stock} + ${quantity}`})
        .where(eq(productVariants.id, variantId))
        .returning());
}

export const adjustVariantStock = async (productId: string, variantId: string, delta: number, exec: Executor = db) => {
    return first(await exec
        .update(productVariants)
        .set({stock: sql`${productVariants.stock} + ${delta}`})
        .where(and(
            eq(productVariants.id, variantId),
            eq(productVariants.productId, productId),
            sql`${productVariants.stock} + ${delta} >= 0`
        ))
        .returning());
}

export const updateProductVariants = async (tx: Tx, productId: string, slug: string, incoming: VariantInput[]) => {
    const existing = await getVariantsByProductId(productId, tx);
    const plan = planVariantSync(existing, incoming);

    await deleteVariantsByIds(plan.remove, tx);

    const priceChanges: {variantId: string; price: number}[] = [];
    for(const {id, priceChanged, ...values} of plan.update) {
        await updateVariant(id, values, tx);
        if(priceChanged) priceChanges.push({variantId: id, price: values.price});
    }
    await createPriceHistoryEntries(priceChanges, tx);
    await createProductVariants(tx, productId, slug, plan.create, plan.keptSkus);
}

export const deleteVariantsByIds = async (ids: string[], exec: Executor = db) => {
    if(!ids.length) return 0;
    const res = await exec
        .delete(productVariants)
        .where(inArray(productVariants.id, ids))
        .returning({id: productVariants.id});
    return res.length;
}