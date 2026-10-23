import { index, numeric, pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { productVariants } from "./variants";

export const priceHistory = pgTable("price_history", {
    id: text().primaryKey().notNull(),
    variantId: text().references(() => productVariants.id).notNull(),
    price: numeric({precision: 10, scale: 2}).notNull(),
    createdAt: timestamp({withTimezone: true}).defaultNow().notNull()
}, (table) => ({
    variantPriceTimelineIdx: index("price_history_variant_date_idx").on(table.variantId, table.createdAt)
}));

export type PriceHistory = typeof priceHistory.$inferSelect;