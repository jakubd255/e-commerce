import { describe, expect, it } from "vitest";
import { resolveFlow } from "./flow";

describe("resolveFlow", () => {
    it("COD: placed immediately, no payment redirect", () => {
        expect(resolveFlow({cod: true})).toEqual({
            initialStatus: "PLACED", redirectsToPayment: false, submitLabel: "Place order"
        });
    });

    it("COD ignores the payment method, even an offsite one", () => {
        expect(resolveFlow({cod: true}, {offsite: true})).toEqual({
            initialStatus: "PLACED", redirectsToPayment: false, submitLabel: "Place order"
        });
    });

    it("offsite payment: pending payment with redirect", () => {
        expect(resolveFlow({cod: false}, {offsite: true})).toEqual({
            initialStatus: "PENDING_PAYMENT", redirectsToPayment: true, submitLabel: "Go to payment"
        });
    });

    it("manual payment: pending payment without redirect", () => {
        expect(resolveFlow({cod: false}, {offsite: false})).toEqual({
            initialStatus: "PENDING_PAYMENT", redirectsToPayment: false, submitLabel: "Place order"
        });
    });

    it("no payment selected on non-COD: pending payment without redirect", () => {
        expect(resolveFlow({cod: false})).toEqual({
            initialStatus: "PENDING_PAYMENT", redirectsToPayment: false, submitLabel: "Place order"
        });
    });
});