import { PaymentMethod } from "./payments/types";
import { ShippingRate } from "./shipping/types";
import { CheckoutContext } from "./types";

type WithRates = {rates: readonly ShippingRate[]};

export const findRate = (m: WithRates, country: string) =>
    m.rates.find(r => r.countries.includes(country));

export const shippingPrice = (m: WithRates, ctx: CheckoutContext) => {
    const rate = findRate(m, ctx.country);
    if(!rate) return null;
    return rate.freeFrom != null && ctx.subtotal >= rate.freeFrom ? 0 : rate.price;
}

export const availablePayments = (methods: readonly PaymentMethod[], currency: string) =>
    methods.filter(m => m.currencies.includes(currency));

export const shippableCountries = (methods: readonly WithRates[]) =>
    [...new Set(methods.flatMap(m => m.rates.flatMap(r => r.countries)))];