import ActionsMenu from "@/components/kit/actions-menu";
import { Row } from "@tanstack/react-table";
import { Archive, Package2, Pencil, Trash2 } from "lucide-react";
import DeleteProductDialog from "./delete-product-dialog";
import setProductActiveAction from "@/actions/products/set-product-active";
import { useSession } from "@/components/providers/session-provider";
import { hasPermission } from "@/lib/auth/permissions";
import { ProductExtended } from "@/db/schema/products";
import RestockProductDialog from "./restock-product-dialog";

interface Props {
    row: Row<ProductExtended>;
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
                label: "Restock",
                icon: Package2,
                dialog: <RestockProductDialog product={product}/>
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