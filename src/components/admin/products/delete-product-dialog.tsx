import deleteProductAcion from "@/actions/products/delete-product";
import ActionDialog from "@/components/kit/action-dialog";
import { useDialogControl } from "@/components/kit/dialog-launcher";
import { Product } from "@/db/schema/products";
import { useFormAction } from "@/lib/hooks/use-form-action";

interface Props {
    product: Product;
}

export default function DeleteProductDialog({product}: Props) {
    const {close} = useDialogControl();
    const [_, action, pending] = useFormAction(deleteProductAcion.bind(null, product.id), {onSuccess: close});

    return(
        <ActionDialog
            title="Delete product"
            description={
                `This will permanently delete "${product.name}". ` +
                `This action cannot be undone.`
            }
            confirmText="Delete"
            variant="destructive"
            action={action}
            pending={pending}
        />
    );
}