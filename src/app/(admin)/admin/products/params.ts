import { CommonSearchParams, parseBaseParams } from "@/db/filters/generic";

export interface ProductSearchParams extends CommonSearchParams {
    categoryPath: string;
}

const PATH_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)*$/;

export const parseProductParams = (params: ProductSearchParams) => {
    const categoryPath = Array.isArray(params.categoryPath) ? params.categoryPath[0] : params.categoryPath;

    return {
        ...parseBaseParams(params),
        categoryPath: categoryPath && PATH_RE.test(categoryPath) ? categoryPath : undefined
    }
}