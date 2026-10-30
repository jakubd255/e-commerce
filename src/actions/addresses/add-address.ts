"use server";

import { createUserAddressAggregate } from "@/db/queries/addresses";
import { validateRequest } from "@/lib/auth/session";
import { actionFailure } from "@/lib/utils/action-result";
import { parseFormData } from "@/lib/utils/form-data-parser";
import { addAddressSchema } from "@/lib/validation/address";
import { redirect } from "next/navigation";

export default async function addAddressAction(_: unknown, data: FormData) {
    const validationResult = parseFormData(addAddressSchema, data);
    if(!validationResult.success) {
        const rawData = validationResult.rawData;
        return actionFailure(validationResult.errors).data(rawData).build();
    }

    const {user} = await validateRequest();
    if(!user) return actionFailure().build();

    const address = await createUserAddressAggregate(validationResult.data, user.id);

    return redirect("/settings/shipping-billing");
}