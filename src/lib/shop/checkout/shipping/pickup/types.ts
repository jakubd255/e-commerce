export interface PickupPoint {
    id: string;
    name: string;
    street: string;
    city: string;
    postalCode: string;
    country: string;
    hours?: string;
}

export interface PickupPointProvider {
    picker: string;
    points?: readonly PickupPoint[];
    search(q: {country: string; query?: string}): Promise<PickupPoint[]>;
    getById(id: string): Promise<PickupPoint | null>;
}

export interface PickupPickerProps {
    methodId: string;
    points: PickupPoint[];
    value: PickupPoint | null;
    onChange: (point: PickupPoint | null) => void;
}