import ActionsMenu from "@/components/kit/actions-menu";
import { ProductListItem } from "@/db/queries/products";
import { Row } from "@tanstack/react-table";
import { Archive, Pencil, Trash2 } from "lucide-react";
import DeleteProductDialog from "./delete-product-dialog";
import setProductActiveAction from "@/actions/products/set-product-active";
import { useSession } from "@/components/providers/session-provider";
import { hasPermission } from "@/lib/auth/permissions";

interface Props {
    row: Row<ProductListItem>;
}

export default function ProductActionsDropdown({row}: Props) {
    const product = row.original;
    const {user} = useSession();

    return(
        <ActionsMenu entries={[
            { 
                label: "Edit", 
                icon: Pencil,
                hidden: !hasPermission(user, "product:update"),
                href: `/admin/products/${product.id}`
            },
            {
                label: product.active ? "Hide" : "Show",
                icon: Archive, 
                hidden: !hasPermission(user, "product:update"),
                onSelect: () => setProductActiveAction(product.id, !product.active)
            },
            {
                label: "Delete", 
                icon: Trash2, 
                destructive: true,
                hidden: !hasPermission(user, "product:delete"),
                dialog: <DeleteProductDialog product={product}/>
            }
        ]}/>
    );
}