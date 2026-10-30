import { ProductInput } from "@/lib/validation/product";
import { rowKey } from "./variants";

type Incoming = ProductInput["variants"][number];
type Existing = {
    id: string; 
    options: Record<string, string>; 
    price: number; 
    sku: string;
}

export const planVariantSync = (existing: Existing[], incoming: Incoming[]) => {
    const byKey = new Map(existing.map(v => [rowKey(v.options), v]));
    const incomingKeys = new Set(incoming.map(v => rowKey(v.options)));

    const update: {
        id: string;
        price: number;
        stock: number;
        position: number;
        priceChanged: boolean;
    }[] = [];

    const create: (Incoming & {position: number})[] = [];

    incoming.forEach((variant, position) => {
        const current = byKey.get(rowKey(variant.options));
        if(!current) return void create.push({...variant, position});
        update.push({
            id: current.id,
            price: variant.price,
            stock: variant.stock,
            position,
            priceChanged: current.price !== variant.price
        });
    });

    return {
        remove: existing.filter(v => !incomingKeys.has(rowKey(v.options))).map(v => v.id),
        keptSkus: existing.filter(v => incomingKeys.has(rowKey(v.options))).map(v => v.sku),
        update,
        create
    }
}