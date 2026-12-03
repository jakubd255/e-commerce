import AddressForm from "@/components/settings/shipping-billing/address-form";
import { getAddressById } from "@/db/queries/addresses";
import { requireAuth } from "@/lib/auth/session";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
    title: "Update address"
}

interface Props {
    params: Promise<{id: string}>;
}

export default async function UpdateAddressPage({params}: Props) {
    await requireAuth();
    
    const {id} = await params;
    
    const address = await getAddressById(id);
    if(!address) notFound();

    return(
        <div className="flex flex-col gap-6 w-full">
            <h1 className="text-4xl font-bold">
                Update address
            </h1>
            <AddressForm address={address}/>
        </div>
    );
}