import { Role, ROLES } from "@/lib/auth/permissions";
import { pgTable, text, timestamp, boolean } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm/relations";
import { sessions } from "./sessions";
import { tokens } from "./tokens";
import { accounts } from "./accounts";
import { auditLogs } from "./audit-logs";

export const users = pgTable("users", {
    id: text().primaryKey().notNull(),
    name: text().notNull(),
    email: text().unique().notNull(),
    pendingEmail: text(),
    verified: boolean().default(false).notNull(),
    password: text(),
    profileImage: text(),
    bio: text(),
    role: text({enum: ROLES}).default("USER").notNull(),
    blocked: boolean().default(false).notNull(),
    createdAt: timestamp({withTimezone: true}).defaultNow().notNull()
});

export type User = typeof users.$inferSelect;
export type UserCreate = Omit<typeof users.$inferInsert, "id"> & {rawPassword?: string | null};
export type UserUpdate = Partial<Omit<UserCreate, "id" | "createdAt">>;
//export type UserUpdate = Partial<Omit<User, "id" | "createdAt" | "password">>;

/*export interface UserCreate {
    name: string;
    email: string;
    rawPassword?: string;
    role?: Role;
    verified?: true;
    profileImage?: string | null;
}*/

export interface UserProfile {
    id: string;
    name: string;
    bio?: string | null;
    profileImage?: string | null;
    email: string;
    pendingEmail?: string | null;
}

export const usersRelations = relations(users, ({many}) => ({
    sessions: many(sessions),
    tokens: many(tokens),
    accounts: many(accounts),
    auditLogs: many(auditLogs)
}));