import { CommonSearchParams, parseBaseParams } from "@/db/filters/generic";

export interface ProductSearchParams extends CommonSearchParams {
    categoryPath: string;
}

export const parseProductParams = (params: ProductSearchParams) => {
    return {
        ...parseBaseParams({...params, pageSize: 12}),
        categoryPath: undefined
    }
}