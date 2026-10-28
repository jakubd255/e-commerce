"use server";

import { deleteCategoryById } from "@/db/queries/categories";
import { withDbErrors } from "@/db/utils/errors";
import { categoryDeleteErrors } from "@/db/utils/errors/categories";
import { hasPermission } from "@/lib/auth/permissions";
import { validateRequest } from "@/lib/auth/session";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { revalidatePath, revalidateTag } from "next/cache";

export default async function deleteCategoryAction(id: string) {
    const {user} = await validateRequest();
    if(!hasPermission(user, "category:delete")) {
        return actionFailure().message("You dont have permission to delete categories.").build();
    }

    const result = await withDbErrors(() => deleteCategoryById(id), categoryDeleteErrors);
    if(!result.ok) {
        return actionFailure().message(result.error).build();
    }

    revalidatePath("/admin/categories");
    revalidateTag("categories", "max");

    return actionSuccess().build();
}