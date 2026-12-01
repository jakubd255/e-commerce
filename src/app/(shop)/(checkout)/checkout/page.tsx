import CheckoutBasketItem from "@/components/shop/checkout/checkout-basket-item";
import CheckoutForm from "@/components/shop/checkout/checkout-form";
import { CheckoutProvider } from "@/components/shop/checkout/checkout-provider";
import CheckoutSummary from "@/components/shop/checkout/checkout-summary";
import { getAddressesByUserId } from "@/db/queries/addresses";
import { validateRequest } from "@/lib/auth/session";
import { getCurrentCartItems } from "@/lib/shop/cart/current";
import { countTotal } from "@/lib/shop/cart/total";
import { getCheckoutOptions } from "@/lib/shop/checkout/options";
import { SHOP_CURRENCY } from "@/lib/shop/config";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Checkout"
}

export default async function CheckoutPage() {
    const {user} = await validateRequest();
    const addresses = user ? await getAddressesByUserId(user.id) : [];
    const items = await getCurrentCartItems();

    const subtotal = countTotal(items);

    const {shipping, payments} = getCheckoutOptions({
        country: "PL",
        currency: SHOP_CURRENCY,
        subtotal
    });
    
    return(
        <div className="flex flex-col gap-6 w-full">
            <h1 className="text-4xl font-bold">
                Checkout
            </h1>
            <CheckoutProvider
                shippingOptions={shipping}
                paymentOptions={payments}
                subtotal={subtotal}
                country="PL"
            >
                <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
                    <div className="order-2 flex min-w-0 flex-1 lg:order-1">
                        <CheckoutForm addresses={addresses}/>
                    </div>
                    <div className="order-1 flex min-w-0 flex-1 flex-col gap-6 lg:order-2">
                        <div className="flex max-h-64 w-full flex-col gap-3 overflow-y-auto lg:max-h-none">
                            {items.map((item, index) => <CheckoutBasketItem item={item} key={index}/>)}
                        </div>
                        <CheckoutSummary/>
                    </div>
                </div>
            </CheckoutProvider>
        </div>
    );
}