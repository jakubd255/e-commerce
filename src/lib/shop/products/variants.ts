export interface OptionDef {
    name: string;
    values: string[];
}

export interface VariantRow {
    id?: string;
    options: Record<string, string>;
    price: string; 
    stock: string; 
    sku: string;
}

export const EMPTY_VARIANT: VariantRow = {options: {}, price: "", stock: "0", sku: ""};

export const rowKey = (o: Record<string, string>) =>
    JSON.stringify(Object.entries(o).sort(([a], [b]) => a.localeCompare(b)));

export const cleanOptions = (defs: OptionDef[]) => {
    const seen = new Set<string>();
    return defs
        .map(d => ({name: d.name.trim(), values: d.values}))
        .filter(d => d.name && d.values.length > 0 && !seen.has(d.name) && !!seen.add(d.name));
}

export function buildVariants(defs: OptionDef[], prev: VariantRow[]): VariantRow[] {
    const byKey = new Map(prev.map(r => [rowKey(r.options), r]));
    const seedPrice = prev[0]?.price ?? "";
    const combos = cleanOptions(defs).reduce<Record<string, string>[]>(
        (acc, o) => acc.flatMap(c => o.values.map(v => ({...c, [o.name]: v}))),
        [{}]
    );
    return combos.map(options => byKey.get(rowKey(options)) ?? {...EMPTY_VARIANT, options, price: seedPrice});
}