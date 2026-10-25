import { User } from "lucia";
import Link from "next/link";

interface Props {
    redirectTo?: string;
    user?: User | null;
}

export default async function BasketLoginHint({redirectTo = "/basket", user}: Props) {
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