import Link from "next/link";
import { DarkModeToggle } from "./dark-mode-toggle";
import NavbarUserDropdown from "./navbar-user-dropdown";
import BasketDrawer from "./shop/basket/basket-drawer";
import { APP_TITLE } from "@/lib/constants";
import CategoryNavigation from "./shop/category-navigation";
import MobileCategoryMenu from "./shop/mobile-category-navigation";
import { getCategoriesTree } from "@/lib/shop/categories/tree";

interface Props {
    showUser?: boolean;
    showCategories?: boolean;
    showBasket?: boolean;
}

export default async function Navbar({showUser=false, showCategories=false, showBasket=false}: Props) {
    const categories = showCategories ? await getCategoriesTree() : [];

    return(
        <header className="w-full px-3 sm:px-4 py-2 z-10 flex justify-between items-center gap-2 border-b sticky top-0 backdrop-blur bg-background/90">
            <div className="flex items-center gap-2 min-w-0">
                <Link href="/">
                    <h1 className="text-xl sm:text-2xl font-bold hover:underline whitespace-nowrap">
                        {APP_TITLE}
                    </h1>
                </Link>
            </div>
            {showCategories && <CategoryNavigation categories={categories}/>}
            <div className="flex gap-2 shrink-0">
                <DarkModeToggle/>
                {showBasket && <BasketDrawer/>}
                {showUser && <NavbarUserDropdown/>}
                {showCategories && <MobileCategoryMenu categories={categories}/>}
            </div>
        </header>
    );
}