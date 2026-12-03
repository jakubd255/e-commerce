"use server";

import { createCategoryAggregate } from "@/db/queries/categories";
import { withDbErrors } from "@/db/utils/errors";
import { categoryDbErrors } from "@/db/utils/errors/categories";
import { hasPermission } from "@/lib/auth/permissions";
import { validateRequest } from "@/lib/auth/session";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { parseFormData } from "@/lib/utils/form-data-parser";
import { addCategorySchema } from "@/lib/validation/category";
import { revalidatePath, revalidateTag } from "next/cache";

export default async function addCategoryAction(_: unknown, data: FormData) {
    const {user} = await validateRequest();
    if(!hasPermission(user, "category:create")) {
        return actionFailure().message("You dont have permission to create categories.").build();
    }

    const validationResult = parseFormData(addCategorySchema, data);
    if(!validationResult.success) {
        const rawData = validationResult.rawData;
        return actionFailure(validationResult.errors).data(rawData).build();
    }

    const {name, slug, parentId} = validationResult.data;

    const result = await withDbErrors(() => createCategoryAggregate(name, slug, parentId), categoryDbErrors);
    if(!result.ok) {
        return actionFailure().errors(result.error).build();
    }

    revalidatePath("/admin/categories");
    revalidateTag("categories", "max");

    return actionSuccess().build();
}