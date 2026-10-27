import { relations } from "drizzle-orm";
import { foreignKey, index, pgTable, text, timestamp, unique } from "drizzle-orm/pg-core";
import { products } from "./products";
import { CONSTRAINTS } from "../utils/errors/constraints";

export const categories = pgTable("categories", {
    id: text().primaryKey().notNull(),
    name: text().notNull(),
    path: text().notNull(),
    parentId: text(),
    createdAt: timestamp().defaultNow().notNull()
}, t => [
    unique(CONSTRAINTS.categoriesPath).on(t.path),
    foreignKey({
        name: CONSTRAINTS.categoriesParentFk,
        columns: [t.parentId],
        foreignColumns: [t.id]
    }).onDelete("restrict"),
    index("categories_parent_id_idx").on(t.parentId)
]);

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