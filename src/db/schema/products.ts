import { relations } from "drizzle-orm";
import { boolean, foreignKey, index, jsonb, pgTable, text, timestamp, unique, varchar } from "drizzle-orm/pg-core";
import { ProductVariant, productVariants } from "./variants";
import { categories, Category } from "./categories";
import { StoredFile } from "@/lib/upload/manifest";
import { CONSTRAINTS } from "../utils/errors/constraints";
import { ProductSummary } from "@/lib/shop/products/summary";

const PRODUCT_STATUS = ["ACTIVE", "INACTIVE", "ARCHIVED"] as const;

export const products = pgTable("products", {
    id: text().primaryKey().notNull(),
    name: varchar({length: 255}).notNull(),
    slug: varchar({length: 255}).notNull(),
    description: text(),
    images: jsonb("images").$type<StoredFile[]>().notNull().default([]),
    active: boolean().notNull().default(true),
    optionNames: text().array().notNull().default([]),
    categoryId: text().notNull(),
    createdAt: timestamp({withTimezone: true}).defaultNow().notNull()
}, t => [
    unique(CONSTRAINTS.productsSlug).on(t.slug),
    foreignKey({
        name: CONSTRAINTS.productsCategoryFk,
        columns: [t.categoryId],
        foreignColumns: [categories.id],
    }).onDelete("restrict"),
    index("products_category_id_idx").on(t.categoryId)
]);

export type ProductStatus = typeof PRODUCT_STATUS[number];
export type Product = typeof products.$inferSelect;
export type ProductCreate = Omit<typeof products.$inferInsert, "id">;
export type ProductUpdate = Partial<Omit<ProductCreate, "id" | "createdAt">>;

export type ProductExtended = Product & {
    category: Category;
    variants: ProductVariant[];
} & ProductSummary;

export const productsRelations = relations(products, ({one, many}) => ({
    category: one(categories, {
        fields: [products.categoryId], 
        references: [categories.id]
    }),
    variants: many(productVariants)
}));