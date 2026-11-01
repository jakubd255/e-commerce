import UpdateProfileForm from "@/components/settings/profile/update-profile-form";
import { requireAuth } from "@/lib/auth/session";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Profile"
}

export default async function SettingsProfilePage() {
    const {user} = await requireAuth();

    return(
        <div className="flex flex-col gap-6 w-full">
            <h1 className="text-4xl font-bold">
                Profile
            </h1>
            <div className="gap-6 lg:gap-10 flex lg:flex-row flex-col-reverse">
                <UpdateProfileForm user={user}/>
            </div>
        </div>
    );
}