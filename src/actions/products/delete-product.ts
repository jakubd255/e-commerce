"use server";

import { deleteProductById } from "@/db/queries/products";
import { withDbErrors } from "@/db/utils/errors";
import { productDeleteErrors } from "@/db/utils/errors/products";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { revalidatePath } from "next/cache";

export default async function deleteProductAcion(id: string) {
    const result = await withDbErrors(() => deleteProductById(id), productDeleteErrors);
    if(!result.ok) {
        return actionFailure().message(result.error).build();
    }
        
    revalidatePath("/admin/products");
    revalidatePath("/products");

    return actionSuccess().build();
}