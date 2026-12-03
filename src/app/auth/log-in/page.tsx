import AuthFormNavigate from "@/components/auth/auth-form-navigate";
import ContinueWithProviders from "@/components/auth/continue-with-providers";
import LogInForm from "@/components/auth/log-in-form";
import SeparatorWithText from "@/components/ui/separator-with-text";
import { APP_TITLE } from "@/lib/constants";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: {
        absolute: `Log in to ${APP_TITLE}`
    }
}

interface Props {
    searchParams: Promise<{redirectTo?: string}>;
}

export default async function LogInPage({searchParams}: Props) {
    const {redirectTo} = await searchParams;

    return(
        <div className="flex flex-col gap-6">
            <h1 className="text-4xl font-bold text-center">
                Log in
            </h1>
            <LogInForm redirectTo={redirectTo}/>
            <SeparatorWithText text="OR"/>
            <ContinueWithProviders redirectTo={redirectTo}/>
            <AuthFormNavigate 
                text="Don't have an account?" 
                href="register" 
                name="Register"
                redirectTo={redirectTo}
            />
        </div>
    );
}