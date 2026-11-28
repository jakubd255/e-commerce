import z from "zod";
import { jsonField } from "./json-field";
import { generateSlug } from "@/lib/shop/products/slug";
import { checkbox, id, money, nullableText, quantity, slug, text } from "./shared";

const stock = z.string()
    .trim()
    .regex(/^\d{1,6}$/, "Whole number, 0 or more")
    .transform(Number);

const variantSchema = z.object({
    options: z.record(z.string(), text(1, 100)),
    price: money,
    stock: quantity,
    sku: nullableText(100)
});

const variants = jsonField(z.array(variantSchema).min(1, "Add at least one variant").max(100));
const description = z.string().trim().max(5000);

const productFields = z.object({
    name: text(2, 200),
    slug: slug(),
    categoryId: id,
    description,
    active: checkbox,
    variants
});

type Fields = z.output<typeof productFields>;

const checkProduct = (p: Fields, ctx: z.RefinementCtx) => {
    if(!p.slug && !generateSlug(p.name)) {
        ctx.addIssue({
            code: "custom",
            path: ["slug"],
            message: "Enter a slug"
        });
    }

    const names = Object.keys(p.variants[0].options);
    const seen = new Set<string>();

    p.variants.forEach((v, i) => {
        const fail = (message: string) =>
            ctx.addIssue({
                code: "custom", 
                path: ["variants", i], 
                message
            });

        const keys = Object.keys(v.options);
        if(keys.length !== names.length || !names.every(n => n in v.options)) {
            return fail("Options do not match");
        }

        const combination = names.map(n => v.options[n].toLowerCase()).join("\u0000");
        if(seen.has(combination)) return fail("Duplicate combination");
        seen.add(combination);
    });
}

const withDerived = <T extends Fields>(p: T) => ({
    ...p,
    slug: p.slug || generateSlug(p.name),
    optionNames: Object.keys(p.variants[0].options)
});

export const addProductSchema = productFields
    .superRefine(checkProduct)
    .transform(withDerived);

export const updateProductSchema = productFields.extend({id})
    .superRefine(checkProduct)
    .transform(withDerived);

export type ProductInput = z.infer<typeof addProductSchema>;