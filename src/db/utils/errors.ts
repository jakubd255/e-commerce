const PG_UNIQUE_VIOLATION = "23505";
const PG_FOREIGN_KEY_VIOLATION = "23503";

interface PgError {
    code?: string; 
    constraint?: string; 
    cause?: unknown
}

const findPgError = (e: unknown): PgError | undefined => {
    let current: unknown = e;
    for(let i = 0; i < 3 && current && typeof current === "object"; i++) {
        const err = current as PgError;
        if(typeof err.code === "string") return err;
        current = err.cause;
    }
    return undefined;
};

export const isUniqueViolation = (e: unknown) => findPgError(e)?.code === PG_UNIQUE_VIOLATION;
export const isForeignKeyViolation = (e: unknown) => findPgError(e)?.code === PG_FOREIGN_KEY_VIOLATION;
export const constraintOf = (e: unknown) => findPgError(e)?.constraint;

export const withDbErrors = async <T, E>(fn: () => Promise<T>, map: (e: unknown) => E | undefined) => {
    try {
        return {ok: true as const, value: await fn()};
    } 
    catch(e) {
        const error = map(e);
        if(!error) throw e;
        return {ok: false as const, error};
    }
}