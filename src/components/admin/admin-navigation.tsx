"use client";

import { Button } from "@/components/ui/button";
import { ChartBarStacked, Home, LinkIcon, Logs, Package, ScanBarcode, Users } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminNavigation() {
    const pathname = usePathname();

    const pages = [
        {
            label: "Dashboard",
            path: "/admin",
            cancelPath: "/admin/",
            icon: Home
        },
        {
            label: "Audit logs",
            path: "/admin/audit-logs",
            icon: Logs
        },
        {
            label: "Users",
            path: "/admin/users",
            icon: Users
        },
        {
            label: "OAuth accounts",
            path: "/admin/accounts",
            icon: LinkIcon
        },
        {
            label: "Categories",
            path: "/admin/categories",
            icon: ChartBarStacked
        },
        {
            label: "Products",
            path: "/admin/products",
            icon: ScanBarcode
        },
        {
            label: "Orders",
            path: "/admin/orders",
            icon: Package
        }
    ];

    return(
        <div className="w-70 flex flex-col gap-2">
            {pages.map((page) => (
                <Button 
                    className="justify-start" 
                    variant={pathname.includes(page.path) && !pathname.includes(page.cancelPath!) ? "secondary" : "ghost"} 
                    key={page.path}
                    asChild
                >
                    <Link href={page.path}>
                        <page.icon/>
                        {page.label}
                    </Link>
                </Button>
            ))}
        </div>
    );
}