import Navbar from "@/components/navbar";

export default function BrowseLayout({children}: Readonly<{children: React.ReactNode}>) {
    return(
        <>
            <Navbar showUser showCategories showBasket/>
            <main className="flex flex-col items-center px-2 sm:px-4 my-10 max-w-4xl mx-auto">
                {children}
            </main>
        </>
    );
}