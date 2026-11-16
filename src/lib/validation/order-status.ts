import { z } from "zod";
import { id, nullableText } from "./shared";

export const updateOrderStatusSchema = z.discriminatedUnion("status", [
    z.object({
        id,
        status: z.literal("SHIPPED"),
        trackingNumber: nullableText(100)
    }),
    z.object({
        id,
        status: z.literal("RETURNED"),
        restock:  z.string().optional().transform(v => v === "on")
    }),
    z.object({
        id,
        status: z.enum(["PAID", "DELIVERED", "CANCELLED"])
    })
]);

export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>;