import { relations } from "drizzle-orm";
import { boolean, index, jsonb, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";
import { productVariants } from "./variants";
import { categories } from "./categories";
import { StoredFile } from "@/lib/upload/manifest";

const PRODUCT_STATUS = ["ACTIVE", "INACTIVE", "ARCHIVED"] as const;

export const products = pgTable("products", {
    id: text().primaryKey().notNull(),
    name: varchar({length: 255}).notNull(),
    slug: varchar({length: 255}).notNull().unique(),
    description: text(),
    images: jsonb("images").$type<StoredFile[]>().notNull().default([]),
    active: boolean().notNull().default(true),
    optionNames: text().array().notNull().default([]),
    categoryId: text().references(() => categories.id, {onDelete: "restrict"}).notNull(),
    createdAt: timestamp({withTimezone: true}).defaultNow().notNull()
}, (table) => ({
    categoryIdx: index("products_category_id_idx").on(table.categoryId)
}));

export type ProductStatus = typeof PRODUCT_STATUS[number];
export type Product = typeof products.$inferSelect;

export const productsRelations = relations(products, ({one, many}) => ({
    category: one(categories, {
        fields: [products.categoryId], 
        references: [categories.id]
    }),
    variants: many(productVariants)
}));