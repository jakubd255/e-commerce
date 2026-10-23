import z from "zod";
import { jsonField } from "./json-field";
import { generateSlug } from "@/lib/shop/products/slug";

const slugRegex = /^([a-z0-9]+(?:-[a-z0-9]+)*)?$/;

const money = z.string().trim()
    .regex(/^\d{1,7}([.,]\d{1,2})?$/, "Enter a price like 49.99")
    .transform(v => Math.round(parseFloat(v.replace(",", ".")) * 100));

const variantSchema = z.object({
    options: z.record(z.string(), z.string().trim().min(1)),
    price: money,
    stock: z.string().trim().regex(/^\d{1,6}$/, "Whole number, 0 or more").transform(Number),
    sku: z.string().trim().transform(v => v || null)
});

const productBaseSchema = z.object({
    name: z.string().trim().min(2).max(200),
    slug: z.string().trim().min(2).max(200).regex(slugRegex, "Only lowercase letters, digits and dashes"),
    categoryId: z.string().min(10),
    description: z.string().trim().max(5000),
    active: z.string().optional().transform(v => v === "on"),
    variants: jsonField(z.array(variantSchema).min(1, "Add at least one variant").max(100))
});

const transformProduct = (d: z.output<typeof productBaseSchema>) => ({
    ...d,
    slug: d.slug || generateSlug(d.name),
    optionNames: Object.keys(d.variants[0].options)
});

const refineProduct = (d: ReturnType<typeof transformProduct>, ctx: z.RefinementCtx) => {
    if(!d.slug) ctx.addIssue({code: "custom", path: ["slug"], message: "Enter a slug"});

    const seen = new Set<string>();
    d.variants.forEach((v, i) => {
        const sameKeys = Object.keys(v.options).length === d.optionNames.length && d.optionNames.every(n => n in v.options);
        const key = d.optionNames.map(n => v.options[n]?.toLowerCase()).join("\u0000");

        if(!sameKeys) {
            ctx.addIssue({code: "custom", path: ["variants", i], message: "Options do not match"});
        }
        else if(seen.has(key)) {
            ctx.addIssue({code: "custom", path: ["variants", i], message: "Duplicate combination"});
        }
        seen.add(key);
    });
};

export const addProductSchema = productBaseSchema
    .transform(transformProduct)
    .superRefine(refineProduct);

export const updateProductSchema = productBaseSchema
    .extend({
        id: z.string().min(10)
    })
    .transform(d => ({
        ...d,
        slug: d.slug || generateSlug(d.name),
        optionNames: Object.keys(d.variants[0].options),
    }))
    .superRefine(refineProduct);

export type ProductData = z.infer<typeof addProductSchema>;
export type UpdateProductData = z.infer<typeof updateProductSchema>;