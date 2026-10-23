import deleteCategoryAction from "@/actions/categories/delete-category";
import ActionDialog from "@/components/kit/action-dialog";
import { useDialogControl } from "@/components/kit/dialog-launcher";
import { Category } from "@/db/schema/categories";
import { useFormAction } from "@/lib/hooks/use-form-action";

interface Props {
    category: Category;
}

export default function DeleteCategoryDialog({category}: Props) {
    const {close} = useDialogControl();
    const [_, action, pending] = useFormAction(deleteCategoryAction.bind(null, category.id), {onSuccess: close});

    return(
        <ActionDialog
            title="Delete category?"
            description={
                `This will permanently delete "${category.name}" and all of its subcategories. ` +
                `Products assigned to this category or its subcategories may be deleted as well. ` +
                `This action cannot be undone.`
            }
            confirmText="Delete"
            variant="destructive"
            action={action}
            pending={pending}
        />
    );
}