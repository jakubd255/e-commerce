"use client";

import { useId } from "react";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export interface InlineRadioOption {
    value: string;
    label: string;
}

interface Props {
    label: string;
    name: string;
    options: InlineRadioOption[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
}

export default function InlineRadioGroup({label, name, options, value, defaultValue, onValueChange}: Props) {
    const labelId = useId();

    return(
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Label id={labelId} className="text-sm">
                {label}
            </Label>
            <RadioGroup
                aria-labelledby={labelId}
                name={name}
                value={value}
                defaultValue={defaultValue}
                onValueChange={onValueChange}
                className="flex flex-row flex-wrap gap-4"
            >
                {options.map(o => (
                    <div key={o.value} className="flex items-center gap-2">
                        <RadioGroupItem id={`${name}-${o.value}`} value={o.value}/>
                        <Label htmlFor={`${name}-${o.value}`} className="cursor-pointer">
                            {o.label}
                        </Label>
                    </div>
                ))}
            </RadioGroup>
        </div>
    );
}