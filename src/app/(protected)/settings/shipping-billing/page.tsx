
import AddressCard from "@/components/settings/shipping-billing/address-card";
import { Button } from "@/components/ui/button";
import { getAddressesByUserId } from "@/db/queries/addresses";
import { requireAuth } from "@/lib/auth/session";
import { APP_TITLE } from "@/lib/constants";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: `Shipping & Billing | ${APP_TITLE}`,
};

export default async function ShippingBillingPage() {
    const {user} = await requireAuth();
    const addresses = await getAddressesByUserId(user.id);

    return(
        <div className="flex flex-col gap-6 w-full">
            <h1 className="text-4xl font-bold">
                Shipping & Billing
            </h1>
            <div className="flex gap-3">
                {addresses.map(address => (
                    <AddressCard address={address} key={address.id}/>
                ))}
            </div>
            <div>
                <Button asChild>
                    <Link href="/settings/shipping-billing/new">
                        Add address
                    </Link>
                </Button>
            </div>
        </div>
    );
}