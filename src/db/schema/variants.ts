import { check, index, integer, jsonb, pgTable, text, timestamp, uniqueIndex, varchar } from "drizzle-orm/pg-core";
import { products } from "./products";
import { relations, sql } from "drizzle-orm";

export const productVariants = pgTable("product_variants", {
    id: text().primaryKey().notNull(),
    productId: text().references(() => products.id, {onDelete: "cascade"}).notNull(),
    sku: varchar({length: 100}).notNull().unique(),
    options: jsonb().$type<Record<string, string>>().notNull().default({}),
    price: integer().notNull(),
    stock: integer().default(0).notNull(),
    position: integer().notNull().default(0),
    createdAt: timestamp({withTimezone: true}).defaultNow().notNull()
}, (table) => [
    index("variants_product_id_idx").on(table.productId),
    uniqueIndex("variants_product_options_uq").on(table.productId, table.options),
    check("variants_price_nonneg", sql`${table.price} >= 0`),
    check("variants_stock_nonneg", sql`${table.stock} >= 0`)
]);

export type ProductVariant = typeof productVariants.$inferSelect;

export const productVariantsRelations = relations(productVariants, ({one}) => ({
    product: one(products, {
        fields: [productVariants.productId],
        references: [products.id]
    })
}));