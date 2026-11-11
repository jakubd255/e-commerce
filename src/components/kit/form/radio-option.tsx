import { Label } from "@/components/ui/label";
import { RadioGroupItem } from "@/components/ui/radio-group";

interface RadioOptionProps {
    name: string;
    value: string;
    label: string;
    extra?: string;
}

export default function RadioOption({name, value, label, extra}: RadioOptionProps) {
    const id = `${name}-${value}`;

    return(
        <Label
            htmlFor={id}
            className="flex items-center gap-3 rounded-md border p-3 cursor-pointer has-data-[state=checked]:border-primary"
        >
            <RadioGroupItem id={id} value={value}/>
            <span className="flex-1">
                {label}
            </span>
            {extra && (
                <span className="text-sm text-muted-foreground">
                    {extra}
                </span>
            )}
        </Label>
    );
}