import db from "..";
import { tokens } from "../schema";
import { and, eq, gt } from "drizzle-orm";
import { TokenType } from "../schema/tokens";
import { Executor, first, newId, one } from "../utils/helpers";

export const createToken = async (userId: string, type: TokenType, exec: Executor = db) => {
    const id = newId();
    const code = newId(5);
    const expiresAt = new Date(Date.now()+1000*60*60);
    
    return one(await exec
        .insert(tokens)
        .values({id, userId, expiresAt, code, type})
        .returning());
}

export const createEmailVerificationToken = async (userId: string, exec: Executor = db) => {
    return createToken(userId, "EMAIL_VERIFICATION", exec);
}

export const createResetPasswordToken = async (userId: string, exec: Executor = db) => {
    return createToken(userId, "RESET_PASSWORD", exec);
}

export const getTokenByCode = async (code: string, exec: Executor = db) => {
    return await exec.query.tokens.findFirst({
        where: eq(tokens.code, code)
    }) ?? null;
}

export const getValidTokenByCode = async (code: string, type: TokenType, exec: Executor = db) => {
    return await exec.query.tokens.findFirst({
        where: and(
            eq(tokens.code, code),
            eq(tokens.type, type),
            gt(tokens.expiresAt, new Date())
        )
    }) ?? null;
}

export const deleteVerificationTokensByUserId = async (userId: string, exec: Executor = db) => {
    return first(await exec
        .delete(tokens)
        .where(and(
            eq(tokens.userId, userId), 
            eq(tokens.type, "EMAIL_VERIFICATION")
        ))
        .returning());
}