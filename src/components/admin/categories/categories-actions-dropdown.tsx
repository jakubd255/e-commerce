import ActionsMenu from "@/components/kit/actions-menu";
import { Category } from "@/db/schema/categories";
import { Row } from "@tanstack/react-table";
import { Trash2 } from "lucide-react";
import DeleteCategoryDialog from "./delete-category-dialog";
import { hasPermission } from "@/lib/auth/permissions";
import { useSession } from "@/components/providers/session-provider";

interface Props {
    row: Row<Category>;
}

export default function CategoryActionsDropdown({row}: Props) {
    const category = row.original;
    const {user} = useSession();

    if(!hasPermission(user, "category:delete")) return null;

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