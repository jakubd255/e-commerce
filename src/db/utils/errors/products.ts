import { dbErrorMapper, FieldErrors } from ".";
import { CONSTRAINTS } from "./constraints";

export const productDbErrors = dbErrorMapper<FieldErrors>([
    {
        kind: "unique", 
        constraint: CONSTRAINTS.variantsSku, 
        error: {variants: ["A SKU is already used by another product"]}
    },
    {
        kind: "unique", 
        constraint: CONSTRAINTS.variantsProductOptions, 
        error: {variants: ["Duplicate variant options"]}
    },
    {
        kind: "unique",
        constraint: CONSTRAINTS.productsSlug, 
        error: {slug: ["This slug is already taken"]}
    },
    {
        kind: "foreign_key",
        constraint: CONSTRAINTS.productsCategoryFk,
        error: {categoryId: ["This category no longer exists"]}
    },
    {
        kind: "check",
        constraint: CONSTRAINTS.variantsPriceNonneg,
        error: {variants: ["Price cannot be negative"]}
    },
    {
        kind: "check",
        constraint: CONSTRAINTS.variantsStockNonneg,
        error: {variants: ["Stock cannot be negative"]}
    },
    {
        kind: "foreign_key",
        constraint: CONSTRAINTS.variantsStockNotFound,
        error: {items: ["Variant no longer exists. Reload and try again."]}
    }
]);

export const productDeleteErrors = dbErrorMapper<string>([
    {
        kind: "foreign_key",
        constraint: CONSTRAINTS.cartItemsVariantFk,
        error: "Cannot delete: this product is in customers' carts. Hide it instead."
    },
    {
        kind: "foreign_key",
        error: "Cannot delete: this product is still in use. Hide it instead."
    }
]);