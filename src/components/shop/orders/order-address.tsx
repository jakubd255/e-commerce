import { AddressValues } from "@/lib/shop/address/values";

interface Props {
    title: string;
    address: AddressValues;
}

export default function OrderAddress({title, address}: Props) {
    return(
        <div className="flex flex-col gap-1 w-max">
            <h3 className="font-semibold">
                {title}
            </h3>
            <div className="text-sm flex flex-col">
                <span>
                    {address.firstName} {address.lastName}
                </span>
                {address.companyName && (
                    <span>
                        {address.companyName}
                    </span>
                )}
                {address.taxId && (
                    <span>
                        Tax ID: {address.taxId}
                    </span>
                )}
                <span>
                    {address.street}
                </span>
                {address.addressLine2 && (
                    <span>
                        {address.addressLine2}
                    </span>
                )}
                <span>
                    {address.postalCode} {address.city}
                </span>
                <span>
                    {address.country}
                </span>
                {address.phone && (
                    <span>
                        {address.phone}
                    </span>
                )}
            </div>
        </div>
    );
}