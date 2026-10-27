import { CommonSearchParams, parseBaseParams } from "@/db/filters/generic";
import { toGrosze } from "@/lib/shop/products/format";

export interface ProductSearchParams extends CommonSearchParams {
    priceFrom: string;
    priceTo: string;
}

export const parseProductParams = (params: ProductSearchParams) => {
    let priceFrom = toGrosze(params.priceFrom);
    let priceTo = toGrosze(params.priceTo);
    if(priceFrom !== undefined && priceTo !== undefined && priceFrom > priceTo) {
        [priceFrom, priceTo] = [priceTo, priceFrom];
    }

    return {
        ...parseBaseParams({...params, pageSize: 12}),
        categoryPath: undefined,
    }
}