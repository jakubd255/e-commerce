"use client";

import { createContext, useContext, useState } from "react";
import { PaymentOption, ShippingOption } from "@/lib/shop/checkout/options";
import { SHOP_CURRENCY } from "@/lib/shop/config";
import { PickupPoint } from "@/lib/shop/checkout/shipping/pickup/types";

interface ContextValue {
    currency: string;
    subtotal: number;
    total: number;
    shippingOptions: ShippingOption[];
    paymentOptions: PaymentOption[];
    shipping?: ShippingOption;
    payment?: PaymentOption;
    setShippingId: (id: string) => void;
    setPaymentId: (id: string) => void;
    country: string;
    pickupPoint: PickupPoint | null;
    setPickupPoint: (p: PickupPoint | null) => void;
}

const CheckoutContext = createContext<ContextValue | null>(null);

interface CheckoutProviderProps {
    shippingOptions: ShippingOption[];
    paymentOptions: PaymentOption[];
    subtotal: number;
    currency?: string;
    children: React.ReactNode;
    country: string;
}

export function CheckoutProvider({shippingOptions, paymentOptions, subtotal, currency = SHOP_CURRENCY, country, children}: CheckoutProviderProps) {
    const [shippingId, setShippingId] = useState(shippingOptions[0]?.id);
    const [paymentId, setPaymentId] = useState(paymentOptions[0]?.id);
    const [pickupPoint, setPickupPoint] = useState<PickupPoint | null>(null);

    const shipping = shippingOptions.find(o => o.id === shippingId) ?? shippingOptions[0];
    const payment = paymentOptions.find(o => o.id === paymentId) ?? paymentOptions[0];
    const total = subtotal + (shipping?.price ?? 0);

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
                shippingOptions,
                paymentOptions,
                shipping,
                payment,
                setPickupPoint,
                setShippingId: selectShipping,
                setPaymentId,
                country,
                pickupPoint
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