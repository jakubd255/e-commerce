"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ValuesInput from "./values-input";
import { OptionDef } from "@/lib/shop/products/variants";

const MAX_OPTIONS = 3;
const PRESETS: OptionDef[] = [
    {name: "Size", values: ["S", "M", "L", "XL", "XXL"]},
    {name: "Color", values: []}
];

interface Props {
    options: OptionDef[];
    onChange: (next: OptionDef[]) => void;
    lockStructure?: boolean;
}

export default function OptionsEditor({options, onChange, lockStructure}: Props) {
    const update = (i: number, patch: Partial<OptionDef>) =>
        onChange(options.map((o, idx) => (idx === i ? {...o, ...patch} : o)));

    const available = [...PRESETS.filter(p => !options.some(o => o.name === p.name)), {name: "", values: []}];

    return(
        <div className="flex flex-col gap-3">
            {options.map((o, i) => (
                <div key={i} className="flex gap-2">
                    <Input 
                        className="w-36" 
                        placeholder="Name" 
                        aria-label="Option name"
                        value={o.name} 
                        disabled={lockStructure}
                        onChange={e => update(i, {name: e.target.value})}
                    />
                    <ValuesInput 
                        values={o.values} 
                        minValues={lockStructure ? 1 : 0}
                        onChange={values => update(i, {values})}
                    />
                    {!lockStructure && (
                        <Button 
                            type="button" 
                            variant="ghost" 
                            size="icon" 
                            aria-label="Remove option"
                            onClick={() => onChange(options.filter((_, idx) => idx !== i))}
                        >
                            <Trash2 className="size-4"/>
                        </Button>
                    )}
                </div>
            ))}
            {!lockStructure && options.length < MAX_OPTIONS && (
                <div className="flex flex-wrap gap-2">
                    {available.map(p => (
                        <Button 
                            key={p.name || "custom"} 
                            type="button" 
                            variant="outline" 
                            size="sm"
                            onClick={() => onChange([...options, p])}
                        >
                            <Plus className="size-3.5" />
                            {p.name || "Custom"}
                        </Button>
                    ))}
                </div>
            )}
        </div>
    );
}