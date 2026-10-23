"use client";

import { BaseTableToolbar } from "../base-table-toolbar";
import { Category } from "@/db/schema/categories";
import DialogLauncher from "@/components/kit/dialog-launcher";
import CategoryDialog from "./category-dialog";

interface Props {
    categories: Category[];
}

export default function CategoriesTableToolbar({categories}: Props) {

    return(
        <div className="flex justify-between">
            <BaseTableToolbar resetKeys={["name", "path"]}>
            </BaseTableToolbar>
            <DialogLauncher trigger={{text: "Add category", variant: "default"}}>
                <CategoryDialog categories={categories}/>
            </DialogLauncher>
        </div>
    );
}