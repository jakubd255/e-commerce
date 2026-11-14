import { createHmac, timingSafeEqual } from "crypto";

const sign = (orderId: string) =>
    createHmac("sha256", process.env.ORDER_TOKEN_SECRET!)
        .update(orderId)
        .digest("base64url");

export const verifyOrderToken = (orderId: string, token: string) => {
    const expected = Buffer.from(sign(orderId));
    const given = Buffer.from(token);
    return expected.length === given.length && timingSafeEqual(expected, given);
}

const withToken = (path: string, orderId: string, params: Record<string, string> = {}) => {
    const query = new URLSearchParams({...params, token: sign(orderId)});
    return `${path}?${query}`;
}

export const orderUrl = (orderId: string) =>
    withToken(`/orders/${orderId}`, orderId);

export const checkoutSuccessUrl = (orderId: string) =>
    withToken("/checkout/success", orderId, {order_id: orderId});

export const absoluteUrl = (path: string) => `${process.env.APP_URL}${path}`;