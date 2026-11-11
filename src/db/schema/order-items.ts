import { check, foreignKey, index, integer, jsonb, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";
import { orders } from "./orders";
import { StoredFile } from "@/lib/upload/manifest";
import { CONSTRAINTS } from "../utils/errors/constraints";
import { productVariants } from "./variants";
import { relations, sql } from "drizzle-orm";

export const orderItems = pgTable("order_items", {
    id: text().primaryKey().notNull(),
    orderId: text().references(() => orders.id, {onDelete: "cascade"}).notNull(),
    variantId: text().references(() => productVariants.id, {onDelete: "restrict"}),
    productName: varchar({length: 255}).notNull(),
    sku: varchar({length: 100}).notNull(),
    options: jsonb().$type<Record<string, string>>().notNull().default({}),
    image: jsonb().$type<StoredFile | null>(),
    unitPrice: integer().notNull(),
    quantity: integer().notNull(),
    createdAt: timestamp({withTimezone: true}).defaultNow().notNull()
}, t => [
    index("order_items_order_id_idx").on(t.orderId),
    foreignKey({
        name: CONSTRAINTS.orderItemsVariantFk,
        columns: [t.variantId],
        foreignColumns: [productVariants.id],
    }).onDelete("set null"),
    check(CONSTRAINTS.orderItemsQuantityPositive, sql`${t.quantity} > 0`),
    check(CONSTRAINTS.orderItemsPriceNonneg, sql`${t.unitPrice} >= 0`)
]);

export type OrderItem = typeof orderItems.$inferSelect;
export type OrderItemCreate = Omit<typeof orderItems.$inferInsert, "id">;
export type OrderItemUpdate = Omit<OrderItemCreate, "id" | "orderId" |"createdAt">;

export const orderItemsRelations = relations(orderItems, ({one}) => ({
    order: one(orders, {
        fields: [orderItems.orderId],
        references: [orders.id]
    }),
    variant: one(productVariants, {
        fields: [orderItems.variantId],
        references: [productVariants.id]
    })
}));