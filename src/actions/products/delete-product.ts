"use server";

import { deleteProductById } from "@/db/queries/products";
import { withDbErrors } from "@/db/utils/errors";
import { productDeleteError } from "@/db/utils/product-errors";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { revalidatePath } from "next/cache";

export default async function deleteProductAcion(id: string) {
    const deleted = await withDbErrors(() => deleteProductById(id), productDeleteError);
    if(!deleted.ok) return actionFailure().message(deleted.error).build();
        
    revalidatePath("/admin/products");
    revalidatePath("/products");

    return actionSuccess().build();
}