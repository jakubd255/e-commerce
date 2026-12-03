"use server";

import { adjustProductStockAggregate } from "@/db/queries/products";
import { withDbErrors } from "@/db/utils/errors";
import { productDbErrors } from "@/db/utils/errors/products";
import { hasPermission } from "@/lib/auth/permissions";
import { validateRequest } from "@/lib/auth/session";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { parseFormData } from "@/lib/utils/form-data-parser";
import { adjustStockSchema } from "@/lib/validation/stock";
import { revalidatePath } from "next/cache";

export default async function restorckProductAction(_:unknown, data: FormData) {
    const {user} = await validateRequest();
    if(!hasPermission(user, "product:update")) {
        return actionFailure().message("You dont have permission to restock products.").build();
    }

    const validationResult = parseFormData(adjustStockSchema, data);
    if(!validationResult.success) {
        return actionFailure(validationResult.errors).build();
    }

    const {productId, items} = validationResult.data;

    const result = await withDbErrors(() => adjustProductStockAggregate(productId, items), productDbErrors);
    if(!result.ok) return actionFailure(result.error).build();

    revalidatePath("/admin/products");
    return actionSuccess().build();
}