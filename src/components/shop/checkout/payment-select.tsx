import { RadioGroup } from "@/components/ui/radio-group";
import RadioOption from "@/components/kit/form/radio-option";
import { PaymentOption } from "@/lib/shop/checkout/options";

interface PaymentSelectProps {
    options: PaymentOption[];
    value?: string;
    onValueChange: (value: string) => void;
}

export default function PaymentSelect({options, value, onValueChange}: PaymentSelectProps) {
    return(
        <RadioGroup name="paymentMethodId" value={value} onValueChange={onValueChange}>
            {options.map(o => (
                <RadioOption
                    key={o.id}
                    name="payment"
                    value={o.id}
                    label={o.label}
                />
            ))}
        </RadioGroup>
    );
}