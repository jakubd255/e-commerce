"use server";

import { deleteCategoryById } from "@/db/queries/categories";
import { withDbErrors } from "@/db/utils/errors";
import { categoryDeleteErrors } from "@/db/utils/errors/categories";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { revalidatePath, revalidateTag } from "next/cache";

export default async function deleteCategoryAction(id: string) {
    const result = await withDbErrors(() => deleteCategoryById(id), categoryDeleteErrors);
    if(!result.ok) {
        return actionFailure().message(result.error).build();
    }

    revalidatePath("/admin/categories");
    revalidateTag("categories", "max");

    return actionSuccess().build();
}