import AddressForm from "@/components/settings/shipping-billing/address-form";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "New address"
}

export default function NewAddressPage() {
    return(
        <div className="flex flex-col gap-6 w-full">
            <h1 className="text-4xl font-bold">
                New address
            </h1>
            <AddressForm/>
        </div>
    );
}