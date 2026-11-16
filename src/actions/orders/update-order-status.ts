"use server";

import { hasPermission } from "@/lib/auth/permissions";
import { validateRequest } from "@/lib/auth/session";
import { cancelOrder, changeOrderStatus, markOrderDelivered, markOrderReturned, markOrderShipped } from "@/lib/shop/orders/service";
import { actionFailure, actionSuccess } from "@/lib/utils/action-result";
import { parseFormData } from "@/lib/utils/form-data-parser";
import { UpdateOrderStatusInput, updateOrderStatusSchema } from "@/lib/validation/order-status";
import { revalidatePath } from "next/cache";

const updateOrderStatus = (data: UpdateOrderStatusInput) => {
    const {id} = data;

    switch(data.status) {
        case "SHIPPED":
            return markOrderShipped(id, data.trackingNumber);
        case "DELIVERED":
            return markOrderDelivered(id);
        case "RETURNED":
            return markOrderReturned(id, data.restock);
        case "CANCELLED":
            return cancelOrder(id, "cancelled", {actor: "admin"});
        case "PAID":
            return changeOrderStatus(id, "PAID", {actor: "admin"});
    }
}

export default async function updateOrderStatusAction(_: unknown, data: FormData) {
    const {user} = await validateRequest();
    if(!hasPermission(user, "order:update")) {
        return actionFailure().build();
    }

    const validationResult = parseFormData(updateOrderStatusSchema, data);
    if(!validationResult.success) {
        return actionFailure(validationResult.errors).build();
    }

    const order = await updateOrderStatus(validationResult.data);

    if(!order) {
        return actionFailure().message("Transition not allowed or order already changed").build();
    }

    revalidatePath("/admin/orders");
    revalidatePath(`/admin/orders/${order.id}`);

    return actionSuccess().build();
}