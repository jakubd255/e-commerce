import ActionsMenu from "@/components/kit/actions-menu";
import { ProductListItem } from "@/db/queries/products";
import { Row } from "@tanstack/react-table";
import { Pencil, Trash2 } from "lucide-react";

interface Props {
    row: Row<ProductListItem>;
}

export default function ProductActionsDropdown({row}: Props) {
    const product = row.original;

    return(
        <ActionsMenu entries={[
            { 
                label: "Edit", 
                icon: Pencil,
                href: `/admin/products/${product.id}`
            },
            {
                label: "Delete", 
                icon: Trash2, 
                destructive: true,
                onSelect: () => {}
            }
        ]}/>
    );
}