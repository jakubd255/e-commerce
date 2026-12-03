import { ROLES } from "@/lib/auth/permissions";
import { pgTable, text, timestamp, boolean } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm/relations";
import { sessions } from "./sessions";
import { tokens } from "./tokens";
import { accounts } from "./accounts";
import { auditLogs } from "./audit-logs";
import { addresses } from "./addresses";
import { orders } from "./orders";

export const users = pgTable("users", {
    id: text().primaryKey().notNull(),
    name: text().notNull(),
    email: text().unique().notNull(),
    pendingEmail: text(),
    verified: boolean().default(false).notNull(),
    password: text(),
    role: text({enum: ROLES}).default("USER").notNull(),
    blocked: boolean().default(false).notNull(),
    defaultShippingAddressId: text().references(() => addresses.id, {onDelete: "set null"}),
    defaultBillingAddressId: text().references(() => addresses.id, {onDelete: "set null"}),
    createdAt: timestamp({withTimezone: true}).defaultNow().notNull()
});

export type User = typeof users.$inferSelect;
export type UserCreate = Omit<typeof users.$inferInsert, "id"> & {rawPassword?: string | null};
export type UserUpdate = Partial<Omit<UserCreate, "id" | "createdAt">>;

export interface UserProfile {
    id: string;
    name: string;
    email: string;
    pendingEmail?: string | null;
}

export const usersRelations = relations(users, ({many}) => ({
    sessions: many(sessions),
    tokens: many(tokens),
    accounts: many(accounts),
    auditLogs: many(auditLogs),
    addresses: many(addresses),
    orders: many(orders)
}));