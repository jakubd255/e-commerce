import ActionsMenu from "@/components/kit/actions-menu";
import { Category } from "@/db/schema/categories";
import { Row } from "@tanstack/react-table";
import { Trash2 } from "lucide-react";
import DeleteCategoryDialog from "./delete-category-dialog";

interface Props {
    row: Row<Category>;
}

export default function CategoryActionsDropdown({row}: Props) {
    const category = row.original;

    return(
        <ActionsMenu entries={[
            { 
                label: "Delete", 
                icon: Trash2, 
                destructive: true,
                dialog: <DeleteCategoryDialog category={category}/>
            }
        ]}/>
    );
}