import { PickupPoint } from "@/lib/shop/checkout/shipping/pickup/types";

interface Props {
    point: PickupPoint;
    title?: string;
}

export default function OrderPickupPoint({point, title = "Pickup point"}: Props) {
    return(
        <div className="text-sm">
            <p className="font-medium">
                {title}
            </p>
            <p>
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
            <p className="text-muted-foreground">
                Id: {point.id}
            </p>
        </div>
    );
}