"use server";

import { getProductById, updateProduct } from "@/db/queries/products";
import { constraintOf, isForeignKeyViolation, isUniqueViolation } from "@/db/utils/errors";
import { definePolicy, FILE_POLICIES } from "@/lib/upload/policy";
import { syncFiles } from "@/lib/upload/sync-files";
import { actionFailure } from "@/lib/utils/action-result";
import { parseFormData } from "@/lib/utils/form-data-parser";
import { updateProductSchema } from "@/lib/validation/product";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export default async function updateProductAction(_: unknown, data: FormData) {
    const validationResult = parseFormData(updateProductSchema, data);
    if(!validationResult.success) {
        const rawData = validationResult.rawData;
        return actionFailure(validationResult.errors).data(rawData).build();
    }

    const {id} = validationResult.data;

    const product = await getProductById(id);
    if(!product) {
        return  actionFailure().build();
    }

    try {
        const result = await syncFiles({
            data,
            policy: definePolicy(FILE_POLICIES.images, {maxFiles: 10}),
            current: product.images,
            scope: "gallery"
        });

        if(result.ok) {
            await updateProduct(id, validationResult.data, result.files);
        }
        else {
            return actionFailure().errors({images: [result.message]}).build();
        }
    } 
    catch(e) {
        if(isUniqueViolation(e)) {
            console.error(e);

            if((constraintOf(e) ?? "").includes("sku")) {
                return actionFailure().errors({variants: ["A SKU is already used by another product"]}).build();
            }
            
            else return actionFailure().errors({slug: ["This slug is already taken"]}).build();
        }
        if(isForeignKeyViolation(e)) {
            return actionFailure().errors({categoryId: ["This category no longer exists"]}).build();
        }
        throw e;
    }

    revalidatePath("/admin/products");
    revalidatePath("/products");
    
    redirect("/admin/products");
}