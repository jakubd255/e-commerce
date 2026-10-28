"use client";

import { useSession } from "@/components/providers/session-provider";
import { BaseTableToolbar } from "../base-table-toolbar";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { hasPermission } from "@/lib/auth/permissions";

export default function ProductsTableToolbar() {
    const {user} = useSession();

    return(
        <div className="flex justify-between">
            <BaseTableToolbar resetKeys={["name"]}>
            </BaseTableToolbar>
            {hasPermission(user, "product:create") && (
                <Button asChild>
                    <Link href="/admin/products/new">
                        Add product
                    </Link>
                </Button>
            )}
        </div>
    );
}