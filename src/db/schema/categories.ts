import { relations } from "drizzle-orm";
import { AnyPgColumn, index, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { products } from "./products";

export const categories = pgTable("categories", {
    id: text().primaryKey().notNull(),
    name: text().notNull(),
    path: text().notNull().unique(),
    parentId: text().references((): AnyPgColumn => categories.id, {onDelete: "restrict"}),
    createdAt: timestamp().defaultNow().notNull()
}, (table) => ({
    parentIdx: index("categories_parent_id_idx").on(table.parentId)
}));

export type Category = typeof categories.$inferSelect;

export const categoriesRelations = relations(categories, ({one, many}) => ({
    parent: one(categories, {
        fields: [categories.parentId], 
        references: [categories.id]
    }),
    children: many(categories),
    products: many(products)
}));

export const getSlug = (c: Pick<Category, "path">) => c.path.split("/").pop()!;