import { check, index, integer, jsonb, pgTable, text, timestamp, unique, varchar } from "drizzle-orm/pg-core";
import { users } from "./users";
import { AddressValues } from "@/lib/shop/address/values";
import { CONSTRAINTS } from "../utils/errors/constraints";
import { relations, sql } from "drizzle-orm";
import { OrderItem, orderItems } from "./order-items";
import { ORDER_STATUSES } from "@/lib/shop/orders/status";
import { PickupPoint } from "@/lib/shop/checkout/shipping/pickup/types";

export const BUYER_TYPES = ["PRIVATE", "COMPANY"] as const;

export const orders = pgTable("orders", {
    id: text().primaryKey().notNull(),
    number: integer().generatedAlwaysAsIdentity({startWith: 1000}).notNull(),
    userId: text().references(() => users.id, {onDelete: "set null"}),
    email: varchar({length: 255}).notNull(),
    buyerType: text({enum: BUYER_TYPES}).notNull(),
    billingAddress: jsonb().$type<AddressValues>().notNull(),
    shippingAddress: jsonb().$type<AddressValues>().notNull(),
    notes: text(),
    shippingMethodId: varchar({length: 100}).notNull(),
    shippingMethodName: varchar({length: 255}).notNull(),
    pickupPoint: jsonb().$type<PickupPoint | null>(),
    paymentMethodId: varchar({length: 100}),
    subtotal: integer().notNull(),
    shippingPrice: integer().notNull(),
    total: integer().notNull(),
    currency: varchar({length: 3}).notNull(),
    status: text({enum: ORDER_STATUSES}).default("PENDING_PAYMENT").notNull(),
    stripeSessionId: text(),
    paymentIntentId: text(),
    refundedAmount: integer().notNull().default(0),
    manualRefundedAmount: integer().notNull().default(0),
    refundNote: text(),
    trackingNumber: text(),
    shippedAt: timestamp({withTimezone: true}),
    expiresAt: timestamp({withTimezone: true}),
    paidAt: timestamp({withTimezone: true}),
    createdAt: timestamp({withTimezone: true}).defaultNow().notNull()
}, t => [
    unique(CONSTRAINTS.ordersNumber).on(t.number),
    unique(CONSTRAINTS.ordersStripeSession).on(t.stripeSessionId),
    index("orders_user_id_idx").on(t.userId),
    index("orders_status_expires_at_idx").on(t.status, t.expiresAt),
    check(CONSTRAINTS.ordersAmountsNonneg, sql`${t.subtotal} >= 0 AND ${t.shippingPrice} >= 0`),
    check(CONSTRAINTS.ordersTotalSum, sql`${t.total} = ${t.subtotal} + ${t.shippingPrice}`)
]);

export type BuyerType = typeof BUYER_TYPES[number];

export type Order = typeof orders.$inferSelect;
export type OrderCreate = Omit<typeof orders.$inferInsert, "id" | "number">;

type ProtectedKeys =
    | "createdAt" | "status" | "paidAt" | "shippedAt" | "trackingNumber"
    | "paymentIntentId" | "refundedAmount" | "manualRefundedAmount" | "refundNote";

export type OrderUpdate = Partial<Omit<OrderCreate, ProtectedKeys>>;

export type OrderExtended = Order & {
    items: OrderItem[];
};

export const ordersRelations = relations(orders, ({one, many}) => ({
    user: one(users, {
        fields: [orders.userId],
        references: [users.id]
    }),
    items: many(orderItems)
}));