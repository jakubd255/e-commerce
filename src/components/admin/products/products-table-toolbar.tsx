"use client";

import { BaseTableToolbar } from "../base-table-toolbar";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface Props {
}

export default function ProductsTableToolbar({}: Props) {
    return(
        <div className="flex justify-between">
            <BaseTableToolbar resetKeys={["name"]}>
            </BaseTableToolbar>
            <Button asChild>
                <Link href="/admin/products/new">
                    Add product
                </Link>
            </Button>
        </div>
    );
}