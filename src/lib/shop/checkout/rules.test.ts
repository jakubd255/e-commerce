import { describe, expect, it } from "vitest";
import { PaymentMethod } from "./payments/types";
import { ShippingRate } from "./shipping/types";
import { CheckoutContext } from "./types";
import { availablePayments, findRate, shippableCountries, shippingPrice } from "./rules";

const rate = (over: Partial<ShippingRate> = {}): ShippingRate => ({countries: ["PL"], price: 1500, ...over});
const method = (...rates: ShippingRate[]) => ({rates});
const ctx = (over: Partial<CheckoutContext> = {}): CheckoutContext => ({country: "PL", currency: "PLN", subtotal: 10000, ...over});

const pay = (id: string, currencies: string[]): PaymentMethod => ({id, label: id, provider: "stripe", currencies});

describe("findRate", () => {
    it("returns the rate covering the country", () => {
        const de = rate({countries: ["DE", "CZ"], price: 4900});
        expect(findRate(method(rate(), de), "CZ")).toBe(de);
    });

    it("returns undefined when no rate covers the country", () => {
        expect(findRate(method(rate()), "DE")).toBeUndefined();
    });

    it("returns undefined for a method without rates", () => {
        expect(findRate(method(), "PL")).toBeUndefined();
    });

    it("is case-sensitive (country codes are uppercase)", () => {
        expect(findRate(method(rate()), "pl")).toBeUndefined();
    });

    it("first matching rate wins when rates overlap", () => {
        const first = rate({price: 100});
        const second = rate({price: 200});
        expect(findRate(method(first, second), "PL")).toBe(first);
    });
});

describe("shippingPrice", () => {
    it("returns the base price below the free threshold", () => {
        expect(shippingPrice(method(rate({price: 1500, freeFrom: 30000})), ctx({subtotal: 29999}))).toBe(1500);
    });

    it("is free exactly at the threshold", () => {
        expect(shippingPrice(method(rate({freeFrom: 30000})), ctx({subtotal: 30000}))).toBe(0);
    });

    it("is free above the threshold", () => {
        expect(shippingPrice(method(rate({freeFrom: 30000})), ctx({subtotal: 30001}))).toBe(0);
    });

    it("is never free when the rate has no freeFrom", () => {
        expect(shippingPrice(method(rate({price: 4900})), ctx({subtotal: 10_000_000}))).toBe(4900);
    });

    it("freeFrom of 0 means always free", () => {
        expect(shippingPrice(method(rate({freeFrom: 0})), ctx({subtotal: 0}))).toBe(0);
    });

    it("returns null (not 0) when the country is not covered", () => {
        expect(shippingPrice(method(rate()), ctx({country: "DE"}))).toBeNull();
    });

    it("keeps a legitimately free rate distinct from unavailable", () => {
        expect(shippingPrice(method(rate({price: 0})), ctx())).toBe(0);
    });

    it("applies the threshold of the matching rate only", () => {
        const m = method(rate({countries: ["PL"], price: 1500, freeFrom: 100}), rate({countries: ["DE"], price: 4900}));
        expect(shippingPrice(m, ctx({country: "PL", subtotal: 500}))).toBe(0);
        expect(shippingPrice(m, ctx({country: "DE", subtotal: 500}))).toBe(4900);
    });

    it("works for an empty cart", () => {
        expect(shippingPrice(method(rate({price: 1500, freeFrom: 30000})), ctx({subtotal: 0}))).toBe(1500);
    });

    it("ignores currency (single-currency model)", () => {
        expect(shippingPrice(method(rate({price: 1500})), ctx({currency: "EUR"}))).toBe(1500);
    });
});

describe("availablePayments", () => {
    const methods = [pay("p24", ["PLN", "EUR"]), pay("blik", ["PLN"]), pay("card", ["PLN", "EUR", "USD"])];

    it("keeps only methods supporting the currency", () => {
        expect(availablePayments(methods, "EUR").map(m => m.id)).toEqual(["p24", "card"]);
    });

    it("preserves registry order", () => {
        expect(availablePayments(methods, "PLN").map(m => m.id)).toEqual(["p24", "blik", "card"]);
    });

    it("returns an empty list for an unsupported currency", () => {
        expect(availablePayments(methods, "GBP")).toEqual([]);
    });

    it("is case-sensitive", () => {
        expect(availablePayments(methods, "pln")).toEqual([]);
    });

    it("does not mutate the input", () => {
        const copy = [...methods];
        availablePayments(methods, "USD");
        expect(methods).toEqual(copy);
    });
});

describe("shippableCountries", () => {
    it("returns unique countries across methods and rates", () => {
        const result = shippableCountries([
            method(rate({countries: ["PL"]}), rate({countries: ["DE", "CZ"]})),
            method(rate({countries: ["PL", "SK"]}))
        ]);
        expect([...result].sort()).toEqual(["CZ", "DE", "PL", "SK"]);
        expect(result).toHaveLength(4);
    });

    it("returns an empty list when there are no methods", () => {
        expect(shippableCountries([])).toEqual([]);
    });
});