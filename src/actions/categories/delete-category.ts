"use server";

import { deleteCategoryById } from "@/db/queries/categories";
import { isForeignKeyViolation } from "@/db/utils/errors";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { revalidatePath } from "next/cache";

export default async function deleteCategoryAction(id: string) {
    try {
        await deleteCategoryById(id);
    } 
    catch (e) {
        if(isForeignKeyViolation(e)) {
            return actionFailure().message("Cannot delete. This category still has products or subcategories. Move or delete them first.").build();
        }
        throw e;
    }

    revalidatePath("/admin/categories");

    return actionSuccess().build();
}