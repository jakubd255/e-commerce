import { check, integer, pgTable, text, timestamp, unique } from "drizzle-orm/pg-core";
import { carts } from "./carts";
import { productVariants } from "./variants";
import { relations, sql } from "drizzle-orm";

export const cartItems = pgTable("cart_items", {
    id: text().primaryKey().notNull(),
    cartId: text().references(() => carts.id, {onDelete: "cascade"}).notNull(),
    variantId: text().references(() => productVariants.id, {onDelete: "restrict"}).notNull(),
    quantity: integer().notNull(),
    createdAt: timestamp({withTimezone: true}).defaultNow().notNull()
}, t => [
    unique("cart_items_cart_variant_uq").on(t.cartId, t.variantId),
    check("cart_items_quantity_positive", sql`${t.quantity} > 0`)
]);

export type CartItem = typeof cartItems.$inferSelect;

export const cartItemsRelations = relations(cartItems, ({one}) => ({
    cart: one(carts, {
        fields: [cartItems.cartId],
        references: [carts.id],
    }),
    variant: one(productVariants, {
        fields: [cartItems.variantId],
        references: [productVariants.id]
    })
}));