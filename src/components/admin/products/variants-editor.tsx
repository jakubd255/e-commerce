"use client";

import { cleanOptions, OptionDef, VariantRow } from "@/lib/shop/products/variants";
import OptionsEditor from "./options-editor";
import VariantsTable from "./variants-table";
import FormSubmitError from "@/components/kit/form/form-submit-error";

interface Props {
    slug: string;
    optionDefs: OptionDef[];
    onOptionsChange: (next: OptionDef[]) => void;
    variants: VariantRow[];
    onVariantChange: (index: number, patch: Partial<VariantRow>) => void;
    lockStructure?: boolean;
    errors?: Record<string, string[] | undefined>;
}

export default function VariantsEditor({slug, optionDefs, onOptionsChange, variants, onVariantChange, lockStructure, errors}: Props) {
    return(
        <div className="flex flex-col gap-4">
            <OptionsEditor 
                options={optionDefs} 
                onChange={onOptionsChange} 
                lockStructure={lockStructure}
            />
            <VariantsTable 
                slug={slug} 
                variants={variants} 
                onChange={onVariantChange} 
                errors={errors}
            />
            <FormSubmitError errors={errors?.variants} />
            <input 
                type="hidden" 
                name="optionNames" 
                value={JSON.stringify(cleanOptions(optionDefs).map(o => o.name))}
            />
            <input 
                type="hidden" 
                name="variants" 
                value={JSON.stringify(variants)}
            />
        </div>
    );
}