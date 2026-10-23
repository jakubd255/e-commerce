import { z } from "zod";

export const jsonField = <S extends z.ZodTypeAny>(schema: S) =>
    z.string()
        .transform((s, ctx) => {
            try { 
                return JSON.parse(s) as unknown; 
            }
            catch {
                ctx.addIssue({code: "custom", message: "Invalid data"});
                return z.NEVER;
            }
        })
        .pipe(schema);