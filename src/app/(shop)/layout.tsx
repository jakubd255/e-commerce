import Navbar from "@/components/navbar";

export default async function ShopLayout({children}: Readonly<{children: React.ReactNode}>) {
    return(
        <>
            <Navbar/>
            <main className="flex flex-col items-center px-2 sm:px-4 my-10">
                {children}
            </main>
        </>
    );
}