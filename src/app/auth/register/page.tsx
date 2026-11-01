import AuthFormNavigate from "@/components/auth/auth-form-navigate";
import ContinueWithProviders from "@/components/auth/continue-with-providers";
import RegisterForm from "@/components/auth/register-form";
import SeparatorWithText from "@/components/ui/separator-with-text";
import { APP_TITLE } from "@/lib/constants";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: {
        absolute: `Register to ${APP_TITLE}`
    }
}

interface Props {
    searchParams: Promise<{redirectTo?: string}>;
}

export default async function RegisterPage({searchParams}: Props) {
    const {redirectTo} = await searchParams;

    return(
        <div className="flex flex-col gap-6">
            <h1 className="text-4xl font-bold text-center">
                Register
            </h1>
            <RegisterForm/>
            <SeparatorWithText text="OR"/>
            <ContinueWithProviders redirectTo={redirectTo}/>
            <AuthFormNavigate 
                text="Have an account?" 
                href="log-in" 
                name="Log in"
                redirectTo={redirectTo}
            />
        </div>
    );
}