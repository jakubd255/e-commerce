"use client";

import { LogIn, LogOut, Package, ShieldAlert, UserCog, UserIcon } from "lucide-react";
import logOutAction from "@/actions/auth/log-out";
import { hasPermission } from "@/lib/auth/permissions";
import ActionsMenu from "./kit/actions-menu";
import { useSession } from "./providers/session-provider";

export default function NavbarUserDropdown() {
    const {user} = useSession();

    if(!user) return(
        <ActionsMenu
            trigger={<UserIcon/>}
            triggerVariant="outline"
            entries={[{
                label: "Log in", 
                icon: LogIn, 
                href: "/auth/log-in"
            }]}
        />
    );

    return(
        <ActionsMenu
            trigger={<UserIcon/>}
            triggerVariant="outline"
            entries={[
                {heading: user.name},
                {
                    label: "Account settings", 
                    icon: UserCog, 
                    href: "/settings/profile"
                },
                {
                    label: "My orders",
                    icon: Package,
                    href: "/orders"
                },
                {
                    label: "Admin dashboard", 
                    icon: ShieldAlert, 
                    href: "/admin",
                    hidden: !hasPermission(user, "admin:access")
                },
                {
                    label: "Log out", 
                    icon: LogOut, 
                    onSelect: logOutAction
                }
            ]}
        />
    );
}