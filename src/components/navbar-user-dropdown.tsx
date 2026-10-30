"use client";

import { LogOut, ShieldAlert, UserCog, UserIcon } from "lucide-react";
import logOutAction from "@/actions/auth/log-out";
import { hasPermission } from "@/lib/auth/permissions";
import ActionsMenu from "./kit/actions-menu";
import { User } from "lucia";

interface Props {
    user: User;
}

export default function NavbarUserDropdown({user}: Props) {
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