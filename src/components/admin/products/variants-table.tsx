"use client";

import FormSubmitError from "@/components/kit/form/form-submit-error";
import { Input } from "@/components/ui/input";
import { generateSku } from "@/lib/shop/products/sku";
import { rowKey, VariantRow } from "@/lib/shop/products/variants";


const COLUMNS = [
    {key: "price", label: "Price (PLN)", inputMode: "decimal"},
    {key: "stock", label: "Stock", inputMode: "numeric"},
    {key: "sku", label: "SKU", inputMode: undefined}
] as const;

interface Props {
    slug: string;
    variants: VariantRow[];
    onChange: (index: number, patch: Partial<VariantRow>) => void;
    errors?: Record<string, string[] | undefined>;
}

export default function VariantsTable({slug, variants, onChange, errors}: Props) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm">
                <thead>
                    <tr className="text-left text-muted-foreground">
                        <th className="py-1 pr-2 font-medium">Variant</th>
                        {COLUMNS.map(c => <th key={c.key} className="py-1 pr-2 font-medium">{c.label}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {variants.map((row, i) => {
                        const label = Object.values(row.options).join(" / ") || "Default";
                        return(
                            <tr key={rowKey(row.options)} className="align-top">
                                <td className="py-1 pr-2 pt-3 whitespace-nowrap">
                                    {label}
                                    <FormSubmitError errors={errors?.[`variants.${i}`]}/>
                                </td>
                                {COLUMNS.map(c => (
                                    <td key={c.key} className="py-1 pr-2">
                                        <Input
                                            aria-label={`${c.label} ${label}`}
                                            inputMode={c.inputMode}
                                            value={row[c.key]}
                                            disabled={c.key === "sku" && !!row.id}
                                            placeholder={c.key === "sku" ? generateSku(slug, Object.values(row.options)) : undefined}
                                            onChange={e => onChange(i, {[c.key]: e.target.value})}
                                        />
                                        <FormSubmitError errors={errors?.[`variants.${i}.${c.key}`]}/>
                                    </td>
                                ))}
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}