import z from "zod";

export const addCategorySchema = z.object({
    name: z.string().min(2).max(32),
    slug: z.string().min(2).max(32),
    parentId: z.string().optional().nullable()
});