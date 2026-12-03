import { CommonSearchParams, parseBaseParams } from "@/db/filters/generic";
import { toGrosze } from "@/lib/shop/products/format";

export interface ProductSearchParams extends CommonSearchParams {
    categoryPath: string;
    priceFrom: string;
    priceTo: string;
}

const PATH_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)*$/;

export const parseProductParams = (params: ProductSearchParams) => {
    const categoryPath = Array.isArray(params.categoryPath) ? params.categoryPath[0] : params.categoryPath;

    let priceFrom = toGrosze(params.priceFrom);
    let priceTo = toGrosze(params.priceTo);
    if(priceFrom !== undefined && priceTo !== undefined && priceFrom > priceTo) {
        [priceFrom, priceTo] = [priceTo, priceFrom];
    }

    return {
        ...parseBaseParams(params),
        categoryPath: categoryPath && PATH_RE.test(categoryPath) ? categoryPath : undefined
    }
}