export type DbErrorKind = "unique" | "foreign_key" | "check";

const PG_CODES: Record<string, DbErrorKind> = {
    "23505": "unique",
    "23503": "foreign_key",
    "23514": "check",
};

export class DbConstraintError extends Error {
    constructor(readonly kind: DbErrorKind, readonly constraint: string) {
        super(`${kind} violation: ${constraint}`);
        this.name = "DbConstraintError";
    }
}

interface PgError {
    code?: string;
    constraint?: string;
    cause?: unknown;
}

export type FieldErrors = Record<string, string[]>;

export const describeDbError = (e: unknown): {kind: DbErrorKind; constraint: string} | undefined => {
    let current: unknown = e;
    for(let i = 0; i < 4 && current && typeof current === "object"; i++) {
        if(current instanceof DbConstraintError) {
            return {kind: current.kind, constraint: current.constraint};
        }
        const {code, constraint, cause} = current as PgError;
        const kind = code ? PG_CODES[code] : undefined;
        if(kind) return {kind, constraint: constraint ?? ""};
        current = cause;
    }
    return undefined;
};

type Rule<E> = {kind: DbErrorKind; constraint?: string | RegExp; error: E};

const matchesConstraint = (expected: string | RegExp | undefined, actual: string) => {
    if(expected === undefined) return true;
    return typeof expected === "string" ? expected === actual : expected.test(actual);
};

export const dbErrorMapper = <E>(rules: Rule<E>[]) => (e: unknown): E | undefined => {
    const info = describeDbError(e);
    if(!info) return undefined;
    return rules.find(r => r.kind === info.kind && matchesConstraint(r.constraint, info.constraint))?.error;
};

export const withDbErrors = async <T, E>(fn: () => Promise<T>, map: (e: unknown) => E | undefined) => {
    try {
        return {ok: true as const, value: await fn()};
    }
    catch(e) {
        const error = map(e);
        if(error === undefined) throw e;
        return {ok: false as const, error};
    }
}