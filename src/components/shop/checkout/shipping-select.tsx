import RadioOption from "@/components/kit/form/radio-option";
import { RadioGroup } from "@/components/ui/radio-group";
import { ShippingOption } from "@/lib/shop/checkout/options";
import { formatPrice } from "@/lib/shop/products/format";

interface Props {
    options: ShippingOption[];
    value: string;
    onValueChange: (value: string) => void;
    currency: string;
}

export default function ShippingSelect({options, value, onValueChange, currency}: Props) {
    return(
        <RadioGroup name="shippingMethodId" value={value} onValueChange={onValueChange}>
            {options.map(o => (
                <RadioOption
                    key={o.id}
                    name="shipping"
                    value={o.id}
                    label={o.label}
                    extra={formatPrice(o.price)}
                />
            ))}
        </RadioGroup>
    );
}