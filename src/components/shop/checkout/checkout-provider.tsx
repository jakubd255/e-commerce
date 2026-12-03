"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { PaymentOption, ShippingOption, ShippingView,  } from "@/lib/shop/checkout/options";
import { SHOP_CURRENCY } from "@/lib/shop/config";
import { PickupPoint } from "@/lib/shop/checkout/shipping/pickup/types";
import { shippingPrice } from "@/lib/shop/checkout/rules";

interface ContextValue {
    currency: string;
    subtotal: number;
    total: number;
    country: string;
    setCountry: (country: string) => void;
    shippingOptions: ShippingOption[];
    paymentOptions: PaymentOption[];
    shipping?: ShippingOption;
    payment?: PaymentOption;
    setShippingId: (id: string) => void;
    setPaymentId: (id: string) => void;
    pickupPoint: PickupPoint | null;
    setPickupPoint: (point: PickupPoint | null) => void;
}

const CheckoutContext = createContext<ContextValue | null>(null);

interface CheckoutProviderProps {
    shippingMethods: ShippingView[];
    paymentOptions: PaymentOption[];
    subtotal: number;
    currency?: string;
    initialCountry: string;
    children: React.ReactNode;
}

export function CheckoutProvider({
    shippingMethods,
    paymentOptions,
    subtotal,
    currency = SHOP_CURRENCY,
    initialCountry,
    children
}: CheckoutProviderProps) {
    const [country, setCountryState] = useState(initialCountry);
    const [shippingId, setShippingId] = useState<string>();
    const [paymentId, setPaymentId] = useState(paymentOptions[0]?.id);
    const [pickupPoint, setPickupPoint] = useState<PickupPoint | null>(null);

    const shippingOptions = useMemo(() => {
        const ctx = {country, currency, subtotal};
        return shippingMethods.flatMap(({rates, ...m}) => {
            const price = shippingPrice({rates}, ctx);
            return price === null ? [] : [{...m, price}];
        });
    }, [shippingMethods, country, currency, subtotal]);

    const shipping = shippingOptions.find(o => o.id === shippingId) ?? shippingOptions[0];
    const payment = shipping?.cod
        ? undefined
        : paymentOptions.find(o => o.id === paymentId) ?? paymentOptions[0];
    const total = subtotal + (shipping?.price ?? 0);

    const setCountry = (c: string) => {
        setCountryState(prev => {
            if(prev !== c) setPickupPoint(null);
            return c;
        });
    }

    const selectShipping = (id: string) => {
        setShippingId(id);
        setPickupPoint(null);
    }

    return(
        <CheckoutContext.Provider
            value={{
                currency,
                subtotal,
                total,
                country,
                setCountry,
                shippingOptions,
                paymentOptions,
                shipping,
                payment,
                setShippingId: selectShipping,
                setPaymentId,
                pickupPoint,
                setPickupPoint
            }}
        >
            {children}
        </CheckoutContext.Provider>
    );
}

export function useCheckout() {
    const ctx = useContext(CheckoutContext);
    if(!ctx) throw new Error("useCheckout must be used within CheckoutProvider");
    return ctx;
}