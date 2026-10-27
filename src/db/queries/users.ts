import { hashPassword } from "@/lib/auth/password";
import db from "..";
import { users } from "../schema";
import { count, eq } from "drizzle-orm";
import { buildUserSearchWhere, getUserOrderBy } from "../filters/users";
import { parseUserParams } from "@/app/(admin)/admin/users/params";
import { countTableRows } from "../filters/generic";
import { Role } from "@/lib/auth/permissions";
import { UserCreate, UserUpdate } from "../schema/users";
import { Executor, first, newId, pageOf } from "../utils/helpers";
import { deleteVerificationTokensByUserId } from "./tokens";
import { DbConstraintError } from "../utils/errors";
import { CONSTRAINTS } from "../utils/errors/constraints";

export const createUser = async (data: UserCreate, exec: Executor = db) => {
    const id = newId();
    const password = data.rawPassword ? hashPassword(data.rawPassword) : null;

    const user = first(await exec
        .insert(users)
        .values({id, password, ...data})
        .onConflictDoUpdate({
            target: users.email,
            set: {
                name: data.name, 
                password, 
                pendingEmail: null
            },
            setWhere: eq(users.verified, false)
        })
        .returning());
    if(!user) throw new DbConstraintError("unique", CONSTRAINTS.usersEmail);
    
    return user;
}
export const createUserAggregate = async (name: string, email: string, rawPassword: string) => {
    return await db.transaction(async tx => {
        const user = await createUser({name, email, rawPassword}, tx)
        await deleteVerificationTokensByUserId(user.id, tx);
        return user;
    });
}

export const countUsersByRole = async (role: Role, exec: Executor = db) => {
    const [res] = await exec
        .select({count: count()})
        .from(users)
        .where(eq(users.role, role));
    return res.count;
}

export const getUserById = async (id: string, exec: Executor = db) => {
    return await exec.query.users.findFirst({
        where: eq(users.id, id)
    }) ?? null;
}

export const getUserByEmail = async (email: string, exec: Executor = db) => {
    return await exec.query.users.findFirst({
        where: eq(users.email, email)
    }) ?? null;
}

export const updateUser = async (id: string, data: UserUpdate, exec: Executor = db) => {
    return first(await exec
        .update(users)
        .set(data)
        .where(eq(users.id, id))
        .returning());
}

export const updateUserPassword = async (id: string, rawPassword: string, exec: Executor = db) => {
    const password = hashPassword(rawPassword);
    return updateUser(id, {password}, exec);
};

export const deleteUserById = async (id: string, exec: Executor = db) => {
    return first(await exec
        .delete(users)
        .where(eq(users.id, id))
        .returning());
}

export const getUsersAdmin = async (params: ReturnType<typeof parseUserParams>) => {
    const where = buildUserSearchWhere(params);

    const [rows, total] = await Promise.all([
        db.query.users.findMany({
            where,
            ...pageOf(params),
            orderBy: getUserOrderBy(params.sortField, params.sortOrder),
        }),
        countTableRows(db, users, where)
    ]);
    return {rows, total};
}