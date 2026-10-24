import ActionsMenu from "@/components/kit/actions-menu";
import { ProductListItem } from "@/db/queries/products";
import { Row } from "@tanstack/react-table";
import { Archive, Pencil, Trash2 } from "lucide-react";
import DeleteProductDialog from "./delete-product-dialog";
import setProductActiveAction from "@/actions/products/set-product-active";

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
                label: product.active ? "Hide" : "Show",
                icon: Archive, 
                onSelect: () => setProductActiveAction(product.id, !product.active)
            },
            {
                label: "Delete", 
                icon: Trash2, 
                destructive: true,
                dialog: <DeleteProductDialog product={product}/>
            }
        ]}/>
    );
}