import db from ".."
import { accounts } from "../schema"
import { and, eq } from "drizzle-orm";
import { buildAccountSearchWhere, getAccountOrderBy } from "../filters/accounts";
import { parseAccountsParams } from "@/app/(admin)/admin/accounts/params";
import { countTableRows } from "../filters/generic";
import { OAuthProvider } from "../schema/accounts";
import { Executor, first, newId, one } from "../utils/helpers";

export const createOAuthAccount = async (
    userId: string, 
    provider: OAuthProvider, 
    providerUserId: string, 
    providerUsername: string, 
    exec: Executor = db
) => {
    const id = newId();
    
    return one(await exec
        .insert(accounts)
        .values({id, userId, provider, providerUserId, providerUsername})
        .onConflictDoNothing()
        .returning());
}

export const getOAuthAccountById = async (id: string, exec: Executor = db) => {
    return await exec.query.accounts.findFirst({
        where: eq(accounts.id, id),
        with: {user: true}
    }) ?? null;
}

export const getUserByOAuthAccount = async (provider: OAuthProvider, providerUserId: string, exec: Executor = db) => {
    return await exec.query.accounts.findFirst({
        where: and(
            eq(accounts.provider, provider),
            eq(accounts.providerUserId, providerUserId)
        ),
        with: {user: true}
    }) ?? null;
}

export const getOAuthAccountsByUserId = async (userId: string, exec: Executor = db) => {
    return await exec.query.accounts.findMany({
        where: eq(accounts.userId, userId)
    });
}

export const deleteOAuthAccountById = async (id: string, exec: Executor = db) => {
    return first(await exec
        .delete(accounts)
        .where(eq(accounts.id, id))
        .returning());
}

export const getOAuthAccountsAdmin = async (params: ReturnType<typeof parseAccountsParams>) => {
    const where = buildAccountSearchWhere(params);

    const [rows, total] = await Promise.all([
        db.query.accounts.findMany({
            with: {user: true},
            where: where,
            limit: params.pageSize,
            offset: (params.page - 1) * params.pageSize,
            orderBy: getAccountOrderBy(params.sortField, params.sortOrder),
        }),
        countTableRows(db, accounts, where)
    ]);
    return {rows, total};    
}