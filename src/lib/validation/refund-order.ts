import { z } from "zod";

export const refundOrderSchema = z.object({
    id: z.string().min(10),
    amount: z.string()
        .trim()
        .transform(v => Number(v.replace(",", ".")))
        .pipe(z.number().positive().max(1_000_000))
        .transform(v => Math.round(v * 100)),
    note: z.string().trim().max(200).optional().transform(v => v || undefined)
});