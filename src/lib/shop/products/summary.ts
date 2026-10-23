type VariantLike = {
    price: number; 
    stock: number;
}

export type ProductSummary = {
    variantCount: number;
    priceMin: number | null;
    priceMax: number | null;
    stock: number;
}

export function summarizeVariants(variants: VariantLike[]): ProductSummary {
    const active = variants;
    if(active.length === 0) return {variantCount: 0, priceMin: null, priceMax: null, stock: 0};

    const prices = active.map(v => v.price);
    return {
        variantCount: active.length,
        priceMin: Math.min(...prices),
        priceMax: Math.max(...prices),
        stock: active.reduce((sum, v) => sum + v.stock, 0)
    }
}