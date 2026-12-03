import { z } from "zod";
import { id, money, nullableText } from "./shared";

export const refundOrderSchema = z.object({
    id: id,
    amount: money,
    note: nullableText(255)
});