import { pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";
import { users } from "./users";
import { relations } from "drizzle-orm";
import { cartItems } from "./cart-items";

export const carts = pgTable("carts", {
    id: text().primaryKey().notNull(),
    userId: text().references(() => users.id, {onDelete: "cascade"}).unique(),
    createdAt: timestamp({withTimezone: true}).defaultNow().notNull(),
    updatedAt: timestamp({withTimezone: true}).defaultNow().notNull()
});

export type Cart = typeof carts.$inferSelect;

export const cartsRelations = relations(carts, ({many}) => ({
    items: many(cartItems)
}));