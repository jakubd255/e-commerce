"use client";

import { PickupPoint } from "@/lib/shop/checkout/shipping/pickup/types";
import PickupPointSummary from "./pickup-point-summary";
import DialogLauncher from "@/components/kit/dialog-launcher";
import PickupPointDialog from "./pickup-point-dialog";

interface Props {
    points: PickupPoint[];
    value: PickupPoint | null;
    onChange: (point: PickupPoint) => void;
}

export default function PickupPointField({points, value, onChange}: Props) {
    const trigger = {text: value ? "Change" : "Select pickup point"};

    return(
        <div className="flex items-center justify-between gap-3 rounded-md border p-3">
            {value
                ? <PickupPointSummary point={value}/>
                : <p className="text-sm text-muted-foreground">No pickup point selected</p>
            }
            <DialogLauncher trigger={trigger} className="sm:max-w-lg">
                <PickupPointDialog points={points} onSelect={onChange}/>
            </DialogLauncher>
        </div>
    );
}