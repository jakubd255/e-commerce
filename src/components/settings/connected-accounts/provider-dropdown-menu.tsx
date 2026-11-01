"use client";

import disconnectOAuthAccountAction from "@/actions/accounts/disconnect-account";
import ActionsMenu from "@/components/kit/actions-menu";
import { OAuthAccount } from "@/db/schema/accounts";
import { handleActionResult } from "@/lib/utils/action-result";
import { Ellipsis } from "lucide-react";
import { useRouter } from "next/navigation";

interface Props {
    provider: OAuthAccount;
    disabled?: boolean;
}

export default function ProviderDropdownMenu({provider, disabled=false}: Props) {
    const router = useRouter();
    
    const handleDisconnect = async () => {
        const result = await disconnectOAuthAccountAction(provider.id);
        handleActionResult(result);
        if(result.success) {
            router.push("/settings/connected-accounts");
        }
    }

    return(
        <ActionsMenu 
            trigger={<Ellipsis className="w-4 h-4"/>} 
            triggerVariant="default"
            entries={[
                {
                    label: "Disconnect",
                    destructive: true,
                    disabled: disabled,
                    onSelect: handleDisconnect,
                }
            ]}
        />
    );
}