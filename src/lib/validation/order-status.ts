import { z } from "zod";

export const updateOrderStatusSchema = z.discriminatedUnion("status", [
    z.object({
        id: z.string().min(10),
        status: z.literal("SHIPPED"),
        trackingNumber: z.string().trim().max(100).optional().transform(v => v || null)
    }),
    z.object({
        id: z.string().min(10),
        status: z.literal("RETURNED"),
        restock:  z.string().optional().transform(v => v === "on")
    }),
    z.object({
        id: z.string().min(10),
        status: z.enum(["PAID", "DELIVERED", "CANCELLED"])
    })
]);

export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>