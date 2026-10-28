import Link from "next/link";
import { DarkModeToggle } from "./dark-mode-toggle";
import NavbarUserDropdown from "./navbar-user-dropdown";
import { User } from "lucia";
import NavbarLogInDropdown from "./navbar-login-dropdown";
import BasketDrawer from "./shop/basket/basket-drawer";
import { APP_TITLE } from "@/lib/constants";
import CategoryNavigation from "./shop/category-navigation";

interface Props {
    user?: User | null;
    showCategories?: boolean;
}

export default async function Navbar({user, showCategories=false}: Props) {
    return(
        <header className="w-full px-4 py-2 z-10 flex justify-between items-center border-b sticky top-0 backdrop-blur bg-background/90">
            <Link href="/">
                <h1 className="text-2xl font-bold hover:underline">
                    {APP_TITLE}
                </h1>
            </Link>
            {showCategories && (
                <CategoryNavigation/>
            )}
            <div className="flex gap-2">
                <DarkModeToggle/>
                <BasketDrawer/>
                {user ? <NavbarUserDropdown user={user}/> : <NavbarLogInDropdown/>}
            </div>
        </header>
    );
}