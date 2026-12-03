import { dbErrorMapper, FieldErrors } from ".";
import { CONSTRAINTS } from "./constraints";

export const categoryDbErrors = dbErrorMapper<FieldErrors>([
    {
        kind: "unique", 
        constraint: CONSTRAINTS.categoriesPath, 
        error: {slug: ["This slug is already used in this category"]}
    },
    {
        kind: "foreign_key", 
        constraint: CONSTRAINTS.categoriesParentFk, 
        error: {parentId: ["This parent category no longer exists"]}
    }
]);

export const categoryDeleteErrors = dbErrorMapper<string>([
    {
        kind: "foreign_key",
        constraint: CONSTRAINTS.productsCategoryFk,
        error: "Cannot delete: this category still has products. Move or delete them first."
    },
    {
        kind: "foreign_key",
        constraint: CONSTRAINTS.categoriesParentFk,
        error: "Cannot delete: this category still has subcategories. Delete them first."
    }
]);