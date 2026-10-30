"use server";

import { updateUserAddressAggregate } from "@/db/queries/addresses";
import { validateRequest } from "@/lib/auth/session";
import { actionFailure } from "@/lib/utils/action-result";
import { parseFormData } from "@/lib/utils/form-data-parser";
import { updateAddressSchema } from "@/lib/validation/address";
import { redirect } from "next/navigation";

export default async function updateAddressAction(_: unknown, data: FormData) {
    const validationResult = parseFormData(updateAddressSchema, data);
    if(!validationResult.success) {
        const rawData = validationResult.rawData;
        return actionFailure(validationResult.errors).data(rawData).build();
    }

    const {user} = await validateRequest();
    if(!user) return actionFailure().build();

    const {id} = validationResult.data;

    const address = await updateUserAddressAggregate(id, validationResult.data, user);

    return redirect("/settings/shipping-billing");
}