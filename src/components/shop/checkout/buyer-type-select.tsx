import InlineRadioGroup from "@/components/kit/form/inline-radio-group";

export type BuyerType = "PRIVATE" | "COMPANY";

const OPTIONS = [
    {value: "PRIVATE", label: "Private person"},
    {value: "COMPANY", label: "Company"}
];

interface BuyerTypeSelectProps {
    value: BuyerType;
    onValueChange: (value: BuyerType) => void;
}

export default function BuyerTypeSelect({value, onValueChange}: BuyerTypeSelectProps) {
    return(
        <InlineRadioGroup
            label="Order as:"
            name="buyerType"
            options={OPTIONS}
            value={value}
            onValueChange={v => onValueChange(v as BuyerType)}
        />
    );
}