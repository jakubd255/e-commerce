import { check, index, integer, jsonb, pgTable, text, timestamp, unique, uniqueIndex, varchar } from "drizzle-orm/pg-core";
import { products } from "./products";
import { relations, sql } from "drizzle-orm";
import { CONSTRAINTS } from "../utils/errors/constraints";
import { orderItems } from "./order-items";

export const productVariants = pgTable("product_variants", {
    id: text().primaryKey().notNull(),
    productId: text().references(() => products.id, {onDelete: "cascade"}).notNull(),
    sku: varchar({length: 100}).notNull(),
    options: jsonb().$type<Record<string, string>>().notNull().default({}),
    price: integer().notNull(),
    stock: integer().default(0).notNull(),
    position: integer().notNull().default(0),
    createdAt: timestamp({withTimezone: true}).defaultNow().notNull()
}, t => [
    index("variants_product_id_idx").on(t.productId),
    unique(CONSTRAINTS.variantsSku).on(t.sku),
    uniqueIndex(CONSTRAINTS.variantsProductOptions).on(t.productId, t.options),
    check(CONSTRAINTS.variantsPriceNonneg, sql`${t.price} >= 0`),
    check(CONSTRAINTS.variantsStockNonneg, sql`${t.stock} >= 0`)
]);

export type ProductVariant = typeof productVariants.$inferSelect;
export type VariantCreate = Omit<typeof productVariants.$inferInsert, "id">;
export type VariantUpdate = Partial<Omit<VariantCreate, "id" | "productId" | "createdAt">>;

export type VariantInput = {
    options: Record<string, string>;
    price: number;
    stock: number;
    sku: string | null;
}

export const productVariantsRelations = relations(productVariants, ({one, many}) => ({
    product: one(products, {
        fields: [productVariants.productId],
        references: [products.id]
    }),
    orderItems: many(orderItems)
}));