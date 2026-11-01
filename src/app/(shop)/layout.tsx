import Navbar from "@/components/navbar";
import { SessionProvider } from "@/components/providers/session-provider";
import { BasketProvider } from "@/components/shop/basket/basket-provider";
import { validateRequest } from "@/lib/auth/session";
import { getCurrentCartItems } from "@/lib/shop/cart/current";

export default async function ShopLayout({children}: Readonly<{children: React.ReactNode}>) {
    const {user} = await validateRequest();
    const items = await getCurrentCartItems();

    return(
        <SessionProvider value={{user}}>
            <BasketProvider value={{items}}>
                <Navbar showUser showCategories showBasket/>
                <main className="flex flex-col items-center px-2 sm:px-4 my-10">
                    {children}
                </main>
            </BasketProvider>
        </SessionProvider>
    );
}