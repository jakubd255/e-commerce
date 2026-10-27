import { dbErrorMapper } from ".";
import { CONSTRAINTS } from "./constraints";

export const cartItemDbErrors = dbErrorMapper<string>([
    {
        kind: "foreign_key",
        constraint: CONSTRAINTS.cartItemsVariantFk,
        error: "This product is no longer available."
    },
    {
        kind: "check",
        constraint: CONSTRAINTS.cartItemsQuantityPositive,
        error: "This product is out of stock."
    }
]);