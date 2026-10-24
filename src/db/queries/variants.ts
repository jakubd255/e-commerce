import type { Tx } from "@/db"; 
import { priceHistory, productVariants } from "../schema";
import { generateIdFromEntropySize } from "lucia";
import { ProductData } from "@/lib/validation/product";
import { eq, inArray } from "drizzle-orm";
import { planVariantSync } from "@/lib/shop/products/sync-plan";
import { assignSkus } from "@/lib/shop/products/sku";

export const recordPrices = async (tx: Tx, rows: {variantId: string; price: number}[]) => {
    if(rows.length) await tx
        .insert(priceHistory)
        .values(rows.map(r => ({id: generateIdFromEntropySize(10), ...r})));
}

type VariantInput = ProductData["variants"][number];

export const insertVariants = async (tx: Tx, productId: string, slug: string, items: VariantInput[], takenSkus: string[] = []) => {
    if(!items.length) return;

    const rows = assignSkus(slug, items, takenSkus).map((v, i) => ({
        ...v,
        id: generateIdFromEntropySize(10),
        productId
    }));

    await tx.insert(productVariants).values(rows);
    await recordPrices(tx, rows.map(r => ({variantId: r.id, price: r.price})));
}

export const syncVariants = async (tx: Tx, productId: string, slug: string, incoming: ProductData["variants"]) => {
    const existing = await tx
        .select({
            id: productVariants.id,
            options: productVariants.options,
            price: productVariants.price,
            sku: productVariants.sku,
        })
        .from(productVariants)
        .where(eq(productVariants.productId, productId));

    const plan = planVariantSync(existing, incoming);

    if(plan.remove.length) {
        await tx.delete(productVariants).where(inArray(productVariants.id, plan.remove));
    }

    const changedPrices: {
        variantId: string; 
        price: number;
    }[] = [];

    for(const {id, priceChanged, ...values} of plan.update) {
        await tx.update(productVariants).set(values).where(eq(productVariants.id, id));
        if(priceChanged) changedPrices.push({variantId: id, price: values.price});
    }

    await recordPrices(tx, changedPrices);
    await insertVariants(tx, productId, slug, plan.create, plan.keptSkus);
}