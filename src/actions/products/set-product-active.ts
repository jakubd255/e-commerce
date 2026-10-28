"use server";

import { updateProductActive } from "@/db/queries/products";
import { hasPermission } from "@/lib/auth/permissions";
import { validateRequest } from "@/lib/auth/session";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { revalidatePath } from "next/cache";

export default async function setProductActiveAction(id: string, active: boolean) {
    const {user} = await validateRequest();
    if(!hasPermission(user, "product:update")) {
        return actionFailure().message("You dont have permission to update products.").build();
    }

    const product = await updateProductActive(id, active);
    if(!product) return actionFailure().build();

    revalidatePath("/admin/products");
    revalidatePath("/products");
    
    return actionSuccess().build();
}