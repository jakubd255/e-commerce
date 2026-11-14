"use server";

import { hasPermission } from "@/lib/auth/permissions";
import { validateRequest } from "@/lib/auth/session";
import { changeOrderStatus } from "@/lib/shop/orders/service";
import { OrderStatus } from "@/lib/shop/orders/status";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { revalidatePath } from "next/cache";

export default async function updateOrderStatusAction(id: string, status: OrderStatus) {
    const {user} = await validateRequest();
    if(!hasPermission(user, "order:update")) {
        return actionFailure().build();
    }

    await changeOrderStatus(id, status);

    revalidatePath("/admin/orders");
    revalidatePath(`/admin/orders/${id}`);

    return actionSuccess().build();
}