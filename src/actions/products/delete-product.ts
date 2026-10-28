"use server";

import { deleteProductById } from "@/db/queries/products";
import { withDbErrors } from "@/db/utils/errors";
import { productDeleteErrors } from "@/db/utils/errors/products";
import { hasPermission } from "@/lib/auth/permissions";
import { validateRequest } from "@/lib/auth/session";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { revalidatePath } from "next/cache";

export default async function deleteProductAcion(id: string) {
    const {user} = await validateRequest();
    if(!hasPermission(user, "product:delete")) {
        return actionFailure().message("You dont have permission to delete products.").build();
    }

    const result = await withDbErrors(() => deleteProductById(id), productDeleteErrors);
    if(!result.ok) {
        return actionFailure().message(result.error).build();
    }
        
    revalidatePath("/admin/products");
    revalidatePath("/products");

    return actionSuccess().build();
}