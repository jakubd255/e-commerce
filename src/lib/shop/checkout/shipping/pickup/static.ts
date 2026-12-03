import { PickupPoint, PickupPointProvider } from "./types";

export const createStaticPickupProvider = (points: PickupPoint[]): PickupPointProvider => ({
    picker: "list",
    points,
    async search({country, query}) {
        const q = query?.trim().toLowerCase();
        return points
            .filter(p => p.country === country)
            .filter(p => !q || p.city.toLowerCase().includes(q) || p.postalCode.startsWith(q) || p.name.toLowerCase().includes(q))
            .slice(0, 20);
    },
    async getById(id) {
        return points.find(p => p.id === id) ?? null;
    }
});