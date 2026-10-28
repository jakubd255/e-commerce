"use client";

import { BaseTableToolbar } from "../base-table-toolbar";
import { Category } from "@/db/schema/categories";
import DialogLauncher from "@/components/kit/dialog-launcher";
import CategoryDialog from "./category-dialog";
import { useSession } from "@/components/providers/session-provider";
import { hasPermission } from "@/lib/auth/permissions";

interface Props {
    categories: Category[];
}

export default function CategoriesTableToolbar({categories}: Props) {
    const {user} = useSession();
    
    return(
        <div className="flex justify-between">
            <BaseTableToolbar resetKeys={["name", "path"]}>
            </BaseTableToolbar>
            {hasPermission(user, "category:create") && (
                <DialogLauncher trigger={{text: "Add category", variant: "default"}}>
                    <CategoryDialog categories={categories}/>
                </DialogLauncher>
            )}
        </div>
    );
}