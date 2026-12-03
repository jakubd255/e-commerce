"use client";

import { AddressWithDefaults } from "@/db/schema/addresses";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import countryList from "country-list";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import deleteAddressAction from "@/actions/addresses/delete-address";
import { handleActionResult } from "@/lib/utils/action-result";

interface Props {
    address: AddressWithDefaults;
}

export default function AddressCard({address}: Props) {
    const handleDeleteAddress = async () => {
        const result = await deleteAddressAction(address.id);
        handleActionResult(result);
    }

    return(
        <Card key={address.id} className="justify-between">
            <CardContent className="flex flex-col gap-1">
                <span>
                    {address.firstName} {address.lastName}
                </span>
                <span>
                    {address.street} - {address.city}
                </span>
                {address.addressLine2 && (
                    <span>
                        {address.addressLine2}
                    </span>
                )}
                {address.companyName && (
                    <span>
                        {address.companyName}
                    </span>
                )} 
                {address.taxId && (
                    <span>
                        {address.taxId}
                    </span>
                )}
                <span>
                    {address.postalCode} / {address.city}
                </span>
                {address.region && (
                    <span>
                        {address.region}
                    </span>
                )}
                <span>
                    {countryList.getName(address.country)}
                </span>
                <span>
                    {address.phone}
                </span>
                {address.isDefaultBilling && (
                    <span className="text-green-500">
                        Default billing address
                    </span>
                )}
                {address.isDefaultShipping && (
                    <span className="text-green-500">
                        Default shipping address
                    </span>
                )}
            </CardContent>
            <CardFooter className="flex gap-3">
                <Button variant="outline" asChild>
                    <Link href={`/settings/shipping-billing/${address.id}`}>
                        Edit
                    </Link>
                </Button>
                <Button variant="outline" onClick={handleDeleteAddress}>
                    Delete
                </Button>
            </CardFooter>
        </Card>
    );
}