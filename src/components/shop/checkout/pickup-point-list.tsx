"use client";

import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { PickupPoint } from "@/lib/shop/checkout/shipping/pickup/types";
import PickupPointSummary from "./pickup-point-summary";

interface Props {
    points: PickupPoint[];
    onSelect: (point: PickupPoint) => void;
}

export default function PickupPointList({points, onSelect}: Props) {
    const [query, setQuery] = useState("");

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if(!q) return points;
        return points.filter(p =>
            p.city.toLowerCase().includes(q)
            || p.name.toLowerCase().includes(q)
            || p.postalCode.startsWith(q)
        );
    }, [points, query]);

    return(
        <div className="space-y-2">
            {points.length > 5 && (
                <Input
                    type="search"
                    placeholder="Search by city, postal code or name"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                />
            )}
            <div className="max-h-72 space-y-2 overflow-y-auto">
                {filtered.length === 0 && (
                    <p className="text-sm text-muted-foreground">
                        No pickup points found.
                    </p>
                )}
                {filtered.map(p => (
                    <button
                        key={p.id}
                        type="button"
                        onClick={() => onSelect(p)}
                        className="w-full rounded-md border p-3 text-left hover:border-primary"
                    >
                        <PickupPointSummary point={p}/>
                    </button>
                ))}
            </div>
        </div>
    );
}