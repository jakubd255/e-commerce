import { AnyPgColumn, pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";
import { users } from "./users";
import { relations } from "drizzle-orm";

export const addresses = pgTable("addresses", {
    id: text().primaryKey().notNull(),
    userId: text().references((): AnyPgColumn => users.id, {onDelete: "set null"}),
    firstName: varchar({length: 100}).notNull(),
    lastName: varchar({length: 100}).notNull(),
    phone: varchar({length: 30}).notNull(),
    country: varchar({length: 2}).notNull(),
    street: varchar({length: 255}).notNull(),
    addressLine2: varchar({length: 255}),
    postalCode: varchar({length: 20}).notNull(),
    region: varchar({length: 100}),
    city: varchar({length: 100}).notNull(),
    companyName: varchar({length: 255}),
    taxId: varchar({length: 100}),
    createdAt: timestamp({withTimezone: true}).defaultNow().notNull()
});

export type Address = typeof addresses.$inferSelect;
export type AddressCreate = Omit<typeof addresses.$inferInsert, "id">;
export type AddressUpdate = Partial<Omit<AddressCreate, "id" | "createdAt">>;

export type AddressWithDefaults = Address & {
    isDefaultBilling: boolean;
    isDefaultShipping: boolean;
}

export const addressesRelations = relations(addresses, ({one}) => ({
    product: one(users, {
        fields: [addresses.userId],
        references: [users.id]
    })
}));