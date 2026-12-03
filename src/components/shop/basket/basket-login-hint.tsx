"use client";

import { useSession } from "@/components/providers/session-provider";
import Link from "next/link";

interface Props {
    redirectTo?: string;
}

export default function BasketLoginHint({redirectTo = "/basket"}: Props) {
    const {user} = useSession();
    
    if(!user) return(
        <p className="text-center text-sm text-muted-foreground">
            Have an account?{" "}
            <Link
                href={`/auth/log-in?redirect=${encodeURIComponent(redirectTo)}`}
                className="font-bold text-primary hover:underline"
            >
                Log in
            </Link>
        </p>
    );
}