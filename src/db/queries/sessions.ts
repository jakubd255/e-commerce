import { and, eq, ne} from "drizzle-orm"
import db from ".."
import { sessions } from "../schema/sessions";
import { Executor } from "../utils/helpers";

export const getSessionsByUserId = async (userId: string, exec: Executor = db) => {
    return await exec.query.sessions.findMany({
        where: eq(sessions.userId, userId)
    });
}

export const getSessionById = async (id: string, exec: Executor = db) => {
    return await exec.query.sessions.findFirst({
        where: eq(sessions.id, id)
    }) ?? null;
}

export const deleteSessionsByUserId = async (userId: string, excludedId?: string | null, exec: Executor = db) => {
    const res = await exec
        .delete(sessions)
        .where(and(
            eq(sessions.userId, userId),
            excludedId ? ne(sessions.id, excludedId) : undefined
        )).returning();
    return res.length;
}