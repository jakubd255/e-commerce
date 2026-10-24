"use server";

import { createProduct, getProductById, updateProduct } from "@/db/queries/products";
import { constraintOf, isForeignKeyViolation, isUniqueViolation, withDbErrors } from "@/db/utils/errors";
import { productDbErrors } from "@/db/utils/product-errors";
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

    const filesResult = await syncFiles({
        data,
        policy: definePolicy(FILE_POLICIES.images, {maxFiles: 10}),
        current: product.images,
        scope: "gallery"
    });
    if(!filesResult.ok) return actionFailure().errors({images: [filesResult.message]}).build();

    const saved = await withDbErrors(() => updateProduct(id, validationResult.data, filesResult.files), productDbErrors);
    if(!saved.ok) return actionFailure().errors(saved.error).build();

    revalidatePath("/admin/products");
    revalidatePath("/products");
    
    redirect("/admin/products");
}