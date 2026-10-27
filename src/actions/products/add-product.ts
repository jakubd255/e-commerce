"use server";

import { createProductAggregate } from "@/db/queries/products";
import { withDbErrors } from "@/db/utils/errors";
import { productDbErrors } from "@/db/utils/errors/products";
import { definePolicy, FILE_POLICIES } from "@/lib/upload/policy";
import { syncFiles } from "@/lib/upload/sync-files";
import { actionFailure } from "@/lib/utils/action-result";
import { parseFormData } from "@/lib/utils/form-data-parser";
import { addProductSchema } from "@/lib/validation/product";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export default async function addProductAction(_: unknown, data: FormData) {
    const validationResult = parseFormData(addProductSchema, data);
    if(!validationResult.success) {
        const rawData = validationResult.rawData;
        return actionFailure(validationResult.errors).data(rawData).build();
    }
    
    const filesResult = await syncFiles({
        data,
        policy: definePolicy(FILE_POLICIES.images, {maxFiles: 10}),
        current: [],
        scope: "gallery"
    });
    if(!filesResult.ok) return actionFailure().errors({images: [filesResult.message]}).build();

    const result = await withDbErrors(() => createProductAggregate(validationResult.data, filesResult.files), productDbErrors);
    if(!result.ok) return actionFailure().errors(result.error).build();

    revalidatePath("/admin/products");
    revalidatePath("/products");
    
    redirect("/admin/products");
}