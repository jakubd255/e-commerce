import { generateIdFromEntropySize } from "lucia";
import db from "@/db";

export type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];
export type Executor = typeof db | Tx;

export const newId = (size = 10) => generateIdFromEntropySize(size);

export const first = <T>(rows: T[]): T | null => rows[0] ?? null;

export const one = <T>(rows: T[]): T => {
    const row = rows[0];
    if(row === undefined) throw new Error("Expected exactly one row, got none");
    return row;
}

export const pageOf = ({page, pageSize}: {page: number; pageSize: number}) => ({
    limit: pageSize,
    offset: (page - 1) * pageSize
});