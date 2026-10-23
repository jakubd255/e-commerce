"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

interface Props {
    values: string[];
    onChange: (values: string[]) => void;
    minValues?: number;
}

export default function ValuesInput({values, onChange, minValues = 0}: Props) {
    const [draft, setDraft] = useState("");

    const commit = () => {
        const v = draft.trim();
        if(v && !values.some(x => x.toLowerCase() === v.toLowerCase())) onChange([...values, v]);
        setDraft("");
    };

    return(
        <div className="flex flex-1 flex-wrap items-center gap-1.5 rounded-md border px-2 py-1.5">
            {values.map(v => (
                <Badge key={v} variant="secondary" className="gap-1">
                    {v}
                    <button 
                        type="button" 
                        aria-label={`Remove ${v}`} 
                        className="disabled:opacity-30"
                        disabled={values.length <= minValues}
                        onClick={() => onChange(values.filter(x => x !== v))}
                    >
                        <X className="size-3"/>
                    </button>
                </Badge>
            ))}
            <Input
                className="h-7 min-w-32 flex-1 border-0 p-0 shadow-none focus-visible:ring-0"
                placeholder="Add value + Enter" 
                aria-label="Add value"
                value={draft} 
                onChange={e => setDraft(e.target.value)} 
                onBlur={commit}
                onKeyDown={e => {
                    if(e.key === "Enter" || e.key === ",") {
                        e.preventDefault(); 
                        commit();
                    }
                }}
            />
        </div>
    );
}