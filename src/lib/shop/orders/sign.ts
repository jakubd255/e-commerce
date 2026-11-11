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

export const orderUrl = (orderId: string) => `/orders/${orderId}?token=${sign(orderId)}`;