import db from "..";
import { priceHistory } from "../schema";
import { Executor, newId } from "../utils/helpers";

export const createPriceHistoryEntries = async (rows: {variantId: string; price: number}[], exec: Executor = db) => {
    if(!rows.length) return [];
    return await exec
        .insert(priceHistory)
        .values(rows.map(row => ({id: newId(), ...row})))
        .returning();
}