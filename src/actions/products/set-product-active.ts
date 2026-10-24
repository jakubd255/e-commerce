"use server";

import { updateProductActive } from "@/db/queries/products";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { revalidatePath } from "next/cache";

export default async function setProductActiveAction(id: string, active: boolean) {
    const product = await updateProductActive(id, active);
    if(!product) return actionFailure().build();

    revalidatePath("/admin/products");
    revalidatePath("/products");
    
    return actionSuccess().build();
}