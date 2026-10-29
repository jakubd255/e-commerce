"use client";

import Link from "next/link";

interface Props {
    text: string;
    href: string;
    name: string;
    redirectTo?: string;
}

export default function AuthFormNavigate({text, href, name, redirectTo}: Props) {
    const safeRedirectTo = redirectTo?.startsWith("/") && !redirectTo.startsWith("//") ? redirectTo : undefined;
    
    return(
        <div>
            {text} &nbsp;
            <Link href={{pathname: href, query: safeRedirectTo}} className="font-bold hover:underline">
                {name}
            </Link>
        </div>
    );
}