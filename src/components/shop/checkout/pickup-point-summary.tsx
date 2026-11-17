import { PickupPoint } from "@/lib/shop/checkout/shipping/pickup/types";

export default function PickupPointSummary({point}: {point: PickupPoint}) {
    return(
        <div className="text-sm">
            <p className="font-medium">
                {point.name}
            </p>
            <p className="text-muted-foreground">
                {point.street}, {point.postalCode} {point.city}
            </p>
            {point.hours && (
                <p className="text-muted-foreground">
                    {point.hours}
                </p>
            )}
        </div>
    );
}