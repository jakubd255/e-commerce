import { Address } from "@/db/schema/addresses";
import { useSession } from "@/components/providers/session-provider";
import { BuyerType } from "@/components/shop/checkout/buyer-type-select";

export function useDefaultAddresses(addresses: Address[]) {
    const {user} = useSession();

    const billing = addresses.find(a => a.id === user?.defaultBillingAddressId);
    const shipping = addresses.find(a => a.id === user?.defaultShippingAddressId);

    const buyerType: BuyerType = billing?.companyName || billing?.taxId ? "COMPANY" : "PRIVATE";
    const shipToDifferent = !!shipping && shipping.id !== billing?.id;

    return {billing, shipping, buyerType, shipToDifferent};
}