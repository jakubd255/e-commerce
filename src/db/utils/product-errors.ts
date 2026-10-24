import { constraintOf, isForeignKeyViolation, isUniqueViolation } from "./errors";

export const productDbErrors = (e: unknown): Record<string, string[]> | undefined => {
    if (isUniqueViolation(e)) {
        return(constraintOf(e) ?? "").includes("sku")
            ? {variants: ["A SKU is already used by another product"]}
            : {slug: ["This slug is already taken"]};
    }
    if(isForeignKeyViolation(e)) return {categoryId: ["This category no longer exists"]};
    return undefined;
}

export const productDeleteError = (e: unknown): string | undefined => {
    if(!isForeignKeyViolation(e)) return undefined;

    const constraint = constraintOf(e) ?? "";
    if(constraint.includes("order")) {
        return "Cannot delete: this product has orders. Hide it instead.";
    }
    return "Cannot delete: this product is still in use. Hide it instead.";
}