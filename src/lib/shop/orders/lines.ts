import { CartItemExtended } from "@/db/schema/cart-items";
import { OrderItem, OrderItemCreate } from "@/db/schema/order-items";
import { OrderCreate } from "@/db/schema/orders";
import { DbConstraintError } from "@/db/utils/errors";
import { CONSTRAINTS } from "@/db/utils/errors/constraints";
import { getShippingMethod } from "../checkout/shipping/registry";
import { SHOP_CURRENCY } from "../config";
import { shippingPrice } from "../checkout/rules";

export type PlaceOrderData = Omit<OrderCreate, "subtotal" | "total" | "cartId" | "currency" | "shippingMethodName" | "shippingPrice">;
export type OrderLine = Pick<CartItemExtended, "variant" | "quantity">;

export const buildOrderLines = (items: CartItemExtended[]): OrderLine[] => {
    if(items.length === 0) {
        throw new DbConstraintError("check", CONSTRAINTS.ordersCartEmpty);
    }

    return [...items]
        .sort((a, b) => a.variantId.localeCompare(b.variantId))
        .map(({variant, quantity}) => {
            if(!variant.product.active) {
                throw new DbConstraintError("foreign_key", CONSTRAINTS.orderItemsVariantFk);
            }
            return {variant, quantity};
        });
}

export const calculateSubtotal = (lines: OrderLine[]) =>
    lines.reduce((sum, l) => sum + l.variant.price * l.quantity, 0);

export const resolveShipping = (methodId: string, country: string, subtotal: number) => {
    const method = getShippingMethod(methodId);
    const ctx = {country, subtotal, currency: SHOP_CURRENCY};
    const price = method ? shippingPrice(method, ctx) : null;

    if(!method || price === null) {
        throw new DbConstraintError("check", CONSTRAINTS.ordersShippingUnavailable);
    }

    return {
        shippingMethodId: method.id,
        shippingMethodName: method.label,
        shippingPrice: price
    };
}

export const buildOrderData = (data: PlaceOrderData, cartId: string, lines: OrderLine[]): OrderCreate => {
    const subtotal = calculateSubtotal(lines);
    const shipping = resolveShipping(data.shippingMethodId, data.shippingAddress.country, subtotal);

    return {
        ...data,
        ...shipping,
        currency: SHOP_CURRENCY,
        subtotal,
        total: subtotal + shipping.shippingPrice
    };
}

export const toOrderItemData = (orderId: string, {variant, quantity}: OrderLine): OrderItemCreate => ({
    orderId,
    variantId: variant.id,
    productName: variant.product.name,
    sku: variant.sku,
    options: variant.options,
    image: variant.product.images[0] ?? null,
    unitPrice: variant.price,
    quantity
});

export const buildRestockLines = (items: OrderItem[]) => {
    const quantities = new Map<string, number>();

    for(const {variantId, quantity} of items) {
        if(variantId === null) continue;
        quantities.set(variantId, (quantities.get(variantId) ?? 0) + quantity);
    }

    return [...quantities.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([variantId, quantity]) => ({variantId, quantity}));
}