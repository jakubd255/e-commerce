"use server";

import { createCategory } from "@/db/queries/categories";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { parseFormData } from "@/lib/utils/form-data-parser";
import { addCategorySchema } from "@/lib/validation/category";
import { revalidatePath } from "next/cache";

export default async function addCategoryAction(_: unknown, data: FormData) {
    const validationResult = parseFormData(addCategorySchema, data);
    if(!validationResult.success) {
        const rawData = validationResult.rawData;
        return actionFailure(validationResult.errors).data(rawData).build();
    }

    const {name, slug, parentId} = validationResult.data;

    const parentIdFixed = !parentId || ["null", "__none__", ""].includes(parentId) ? null : parentId;

    await createCategory(name, slug, parentIdFixed);

    revalidatePath("/admin/categories");

    return actionSuccess().build();
}