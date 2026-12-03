import { z } from "zod";

export const id = z.string().min(10);
export const email = z.string().trim().toLowerCase().pipe(z.email("Invalid e-mail").max(255));
export const password = z.string().min(8);
export const checkbox = z.string().optional().transform(v => v === "on" || v === "true");

export const text = (min: number, max: number) => z.string().trim().min(min).max(max);

export const defaultText = (max: number) => z.string().trim().max(max).default("");

export const nullableText = (max: number) =>
    z.string().trim().max(max).optional().nullable().transform(v => v || null);

export const slug = (max = 200) => z.string().trim().max(max)
    .regex(/^([a-z0-9]+(?:-[a-z0-9]+)*)?$/, "Only lowercase letters, digits and dashes");

export const money = z.string().trim()
    .regex(/^\d{1,7}([.,]\d{1,2})?$/, "Enter an amount like 49.99")
    .transform(v => Math.round(parseFloat(v.replace(",", ".")) * 100));

export const passwordsMatch = (field: string, confirm: string) =>
    (data: Record<string, unknown>, ctx: z.RefinementCtx) => {
        if(data[field] !== data[confirm]) {
            ctx.addIssue({code: "custom", path: [confirm], message: "Passwords don't match"});
        }
    }

export const quantity = z.string()
    .trim()
    .regex(/^\d{1,6}$/, "Whole number, 0 or more")
    .transform(Number);

export const delta = z.string()
    .trim()
    .regex(/^-?\d{1,6}$/, "Whole number")
    .transform(Number);