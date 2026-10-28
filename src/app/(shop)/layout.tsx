import Navbar from "@/components/navbar";
import { validateRequest } from "@/lib/auth/session";

export default async function ShopLayout({children}: Readonly<{children: React.ReactNode}>) {
    const {user} = await validateRequest();

    return(
        <>
            <Navbar user={user} showCategories/>
            <main className="flex flex-col items-center px-2 sm:px-4 my-10">
                {children}
            </main>
        </>
    );
}