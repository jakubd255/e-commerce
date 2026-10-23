const fold = (s: string) => s.replace(/ł/gi, "l").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase();

const segment = (s: string, sep = "") => fold(s).replace(/[^A-Z0-9]+/g, sep).replace(/^-+|-+$/g, "");

export const generateSku = (productSlug: string, optionValues: string[]) =>
    [segment(productSlug, "-"), ...optionValues.map(v => segment(v))].filter(Boolean).join("-");

type SkuVariant = {options: Record<string, string>; sku: string | null};

export function assignSkus<T extends SkuVariant>(slug: string, variants: T[], taken: Iterable<string> = []): (T & {sku: string})[] {
    const used = new Set([...taken, ...variants.map(v => v.sku).filter(Boolean) as string[]]);

    return variants.map(v => {
        if(v.sku) return {...v, sku: v.sku};
        const base = generateSku(slug, Object.values(v.options));
        let sku = base;
        for(let n = 2; used.has(sku); n++) sku = `${base}-${n}`;
        used.add(sku);
        return {...v, sku};
    });
}