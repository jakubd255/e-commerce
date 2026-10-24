"use server";

import { deleteProductById } from "@/db/queries/products";
import { isForeignKeyViolation } from "@/db/utils/errors";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { revalidatePath } from "next/cache";

export default async function deleteProductAcion(id: string) {
    try {
        await deleteProductById(id);
    } 
    catch (e) {
        if(isForeignKeyViolation(e)) {
            return actionFailure().message("Cannot delete. This product is in cart.").build();
        }
        throw e;
    }

    revalidatePath("/admin/products");
    revalidatePath("/products");

    return actionSuccess().build();
}