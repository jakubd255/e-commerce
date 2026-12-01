"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "../ui/button";
import { Drawer, DrawerClose, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger } from "../ui/drawer";

export type CategoryLink = {
    name: string;
    path: string;
}

export default function MobileCategoryMenu({categories}: {categories: CategoryLink[]}) {
    return(
        <Drawer direction="right" handleOnly>
            <DrawerTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden" aria-label="Open menu">
                    <Menu className="w-4 h-4"/>
                </Button>
            </DrawerTrigger>
            <DrawerContent className="data-[vaul-drawer-direction=right]:max-w-xs" showCloseButton>
                <DrawerHeader>
                    <DrawerTitle>
                        Categories
                    </DrawerTitle>
                </DrawerHeader>
                <nav className="flex flex-col gap-1 overflow-y-auto px-4">
                    {categories.map(category => (
                        <DrawerClose asChild key={category.path}>
                            <Button variant="ghost" className="justify-start" asChild>
                                <Link href={`/category/${category.path}`}>
                                    {category.name}
                                </Link>
                            </Button>
                        </DrawerClose>
                    ))}
                </nav>
            </DrawerContent>
        </Drawer>
    );
}