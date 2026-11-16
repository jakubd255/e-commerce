import z from "zod";
import { id, text } from "./shared";

export const updateProfileSchema = z.object({
    id,
    name: text(2, 32)
});