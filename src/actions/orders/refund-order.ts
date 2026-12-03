"use server";

import { hasPermission } from "@/lib/auth/permissions";
import { validateRequest } from "@/lib/auth/session";
import { refundOrderManually } from "@/lib/shop/orders/service";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { parseFormData } from "@/lib/utils/form-data-parser";
import { refundOrderSchema } from "@/lib/validation/refund-order";
import { revalidatePath } from "next/cache";

export default async function refundOrderAction(_: unknown, data: FormData) {
    const {user} = await validateRequest();
    if(!hasPermission(user, "order:update")) {
        return actionFailure().build();
    }

    const validationResult = parseFormData(refundOrderSchema, data);
    if(!validationResult.success) {
        return actionFailure(validationResult.errors).build();
    }

    const {id, amount, note} = validationResult.data;

    const order = await refundOrderManually(id, amount, note);
    if(!order) {
        return actionFailure().build();
    }

    revalidatePath("/admin/orders");
    revalidatePath(`/admin/orders/${id}`);

    return actionSuccess().build();
}