import { SessionProvider } from "@/components/providers/session-provider";
import { BasketProvider } from "@/components/shop/basket/basket-provider";
import { validateRequest } from "@/lib/auth/session";
import { getCurrentCartItems } from "@/lib/shop/cart/current";

export default async function ShopLayout({children}: Readonly<{children: React.ReactNode}>) {
    const [{user}, items] = await Promise.all([
        validateRequest(),
        getCurrentCartItems()
    ]);

    return(
        <SessionProvider value={{user}}>
            <BasketProvider value={{items}}>
                {children}
            </BasketProvider>
        </SessionProvider>
    );
}