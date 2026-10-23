"use client";

import { Category } from "@/db/schema/categories";
import { useRef } from "react";
import { useFormAction } from "@/lib/hooks/use-form-action";
import addCategoryAction from "@/actions/categories/add-category";
import { generateSlug } from "@/lib/shop/products/slug";
import ActionDialog from "@/components/kit/action-dialog";
import { FieldGroup } from "@/components/kit/form/form";
import { TextField } from "@/components/kit/form/fields";
import { useFormValues } from "@/lib/hooks/use-form-values";
import { CategoryField } from "@/components/admin/categories/category-field";
import { useDialogControl } from "@/components/kit/dialog-launcher";

interface Props {
    categories: Category[];
    category?: Category;
}

export default function CategoryDialog({categories, category}: Props) {
    const {close} = useDialogControl();
    const isEdit = !!category; 

    const [state, action, pending] = useFormAction(addCategoryAction, {onSuccess: close});

    const {bind, set} = useFormValues({
        name: "", 
        slug: "", 
        parentId: "__none__"
    });

    const slugEdited = useRef(false);

    const handleEditName = (v: string) => {
        set("name", v);
        if(!slugEdited.current) set("slug", generateSlug(v));
    }

    const handleEditSlug = (v: string) => {
        slugEdited.current = v !== "";
        set("slug", v);
    }

    const excludeIds = category
        ? categories
            .filter(c => c.id === category.id || c.path.startsWith(`${category.path}/`))
            .map(c => c.id)
        : [];

    return(
        <ActionDialog
            title="Add category"
            action={action}
            pending={pending}
        >
            <FieldGroup>
                <TextField 
                    label="Name" 
                    {...bind("name")} 
                    onValueChange={handleEditName}
                    errors={state?.errors?.name}
                />
                <TextField 
                    label="Slug" 
                    {...bind("slug")} 
                    onValueChange={handleEditSlug}
                    errors={state?.errors?.slug}
                />
                <CategoryField
                    label="Parent category"
                    categories={categories}
                    excludeIds={excludeIds}
                    emptyLabel="No parent"
                    groupLabel="Parent categories"
                    {...bind("parentId")}
                    selectFirst
                    errors={state?.errors?.parentId}
                />
                {category && <input type="hidden" name="id" defaultValue={category?.id} hidden/>}
            </FieldGroup>
        </ActionDialog>
    );
}