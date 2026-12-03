import { check, foreignKey, integer, pgTable, text, timestamp, unique } from "drizzle-orm/pg-core";
import { carts } from "./carts";
import { ProductVariant, productVariants } from "./variants";
import { relations, sql } from "drizzle-orm";
import { CONSTRAINTS } from "../utils/errors/constraints";
import { MAX_ITEM_QUANTITY } from "@/lib/shop/cart/constants";
import { Product } from "./products";

export const cartItems = pgTable("cart_items", {
    id: text().primaryKey().notNull(),
    cartId: text().references(() => carts.id, {onDelete: "cascade"}).notNull(),
    variantId: text().notNull(),
    quantity: integer().notNull(),
    createdAt: timestamp({withTimezone: true}).defaultNow().notNull()
}, t => [
    unique(CONSTRAINTS.cartItemsCartVariant).on(t.cartId, t.variantId),
    check(CONSTRAINTS.cartItemsQuantityPositive, sql`${t.quantity} > 0`),
    check(CONSTRAINTS.cartItemsQuantityMax, sql`${t.quantity} <= ${sql.raw(String(MAX_ITEM_QUANTITY))}`),
    foreignKey({
        name: CONSTRAINTS.cartItemsVariantFk,
        columns: [t.variantId],
        foreignColumns: [productVariants.id],
    }).onDelete("restrict")
]);

export type CartItem = typeof cartItems.$inferSelect;

export type CartItemExtended = CartItem & {
    variant: ProductVariant & {
        product: Product;
    }
}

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