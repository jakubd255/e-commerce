"use client";

import { useDialogControl } from "@/components/kit/dialog-launcher";
import InfoDialog from "@/components/kit/info-dialog";
import { PickupPoint } from "@/lib/shop/checkout/shipping/pickup/types";
import PickupPointList from "./pickup-point-list";

interface Props {
    points: PickupPoint[];
    onSelect: (p: PickupPoint) => void
}

export default function PickupPointDialog({points, onSelect}: Props) {
    const {close} = useDialogControl();

    return(
        <InfoDialog title="Select pickup point">
            <PickupPointList
                points={points}
                onSelect={p => {
                    onSelect(p);
                    close();
                }}
            />
        </InfoDialog>
    );
}