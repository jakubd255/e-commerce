import { CommonSearchParams, parseBaseParams } from "@/db/filters/generic";

export interface CategorySearchParams extends CommonSearchParams {}

export const parseCategoryParams = (params: CategorySearchParams) => ({
    ...parseBaseParams(params),
    pageSize: 50
});