import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { carts } from "./carts";
import { productVariants } from "./variants";
import { relations } from "drizzle-orm";

export const cartItems = pgTable("cart_items", {
    id: text().primaryKey().notNull(),
    cartId: text().references(() => carts.id).notNull(),
    variantId: text().references(() => productVariants.id, {onDelete: "restrict"}).notNull(),
    quantity: integer().notNull(),
    createdAt: timestamp({withTimezone: true}).defaultNow().notNull()
});

export type CartItem = typeof cartItems.$inferSelect;

export const cartItemsRelations = relations(cartItems, ({one}) => ({
    variant: one(productVariants, {
        fields: [cartItems.variantId],
        references: [productVariants.id]
    })
}));