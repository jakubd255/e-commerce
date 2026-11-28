import z from "zod";
import { delta, id } from "./shared";
import { jsonField } from "./json-field";

const stockChange = z.object({variantId: id, delta});

export const adjustStockSchema = z.object({
    productId: id,
    items: jsonField(z.array(stockChange).max(100))
})
.transform(d => ({
    ...d, 
    items: d.items.filter(i => i.delta !== 0)
}))
.refine(d => d.items.length > 0, {
    path: ["items"], 
    message: "Change at least one variant"
});