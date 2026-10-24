import { CommonSearchParams, parseBaseParams } from "@/db/filters/generic";

export interface ProductSearchParams extends CommonSearchParams {}

export const parseProductParams = (params: ProductSearchParams) => ({
    ...parseBaseParams(params),
    categoryPath: undefined
});