"use client";

import { LogIn, UserIcon } from "lucide-react";
import ActionsMenu from "./kit/actions-menu";

export default function NavbarLogInDropdown() {
    return (
        <ActionsMenu
            trigger={<UserIcon />}
            triggerVariant="outline"
            triggerClassName="rounded-full"
            entries={[{
                label: "Log in", 
                icon: LogIn, 
                href: "/auth/log-in"
            }]}
        />
    );
}