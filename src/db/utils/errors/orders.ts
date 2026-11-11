import { dbErrorMapper } from ".";
import { CONSTRAINTS } from "./constraints";

export const orderDbErrors = dbErrorMapper<string>([
    {
        kind: "check",
        constraint: CONSTRAINTS.variantsStockNonneg,
        error: "Some items are no longer available in the requested quantity. Review your cart and try again."
    },
    {
        kind: "foreign_key",
        constraint: CONSTRAINTS.orderItemsVariantFk,
        error: "Some items are no longer available. Review your cart and try again."
    },
    {
        kind: "check",
        constraint: CONSTRAINTS.ordersCartEmpty,
        error: "Your cart is empty"
    },
    {
        kind: "check",
        constraint: CONSTRAINTS.ordersShippingUnavailable,
        error: "This shipping method is not available for your order"
    }
]);