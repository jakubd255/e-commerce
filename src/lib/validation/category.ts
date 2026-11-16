import z from "zod";
import { text } from "./shared";

export const addCategorySchema = z.object({
    name: text(2, 32),
    slug: text(2, 32),
    parentId: z.string().optional().nullable()
});