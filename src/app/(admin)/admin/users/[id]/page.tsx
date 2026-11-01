import DeleteUserSection from "@/components/admin/users/delete-user-section";
import EmailSection from "@/components/admin/users/email-section";
import ProfileSection from "@/components/admin/users/profile-section";
import RoleSection from "@/components/admin/users/role-section";
import SecuritySection from "@/components/admin/users/security-section";
import { getUserById } from "@/db/queries/users";
import { requireAuth } from "@/lib/auth/session";
import { hasPermission } from "@/lib/auth/permissions";
import { notFound } from "next/navigation";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Update user"
}

interface Props {
    params: Promise<{id: string}>;
}

export default async function AdminUserEditPage({params}: Props) {
    const session = await requireAuth("admin:access");

    const {id} = await params;
    const user = await getUserById(id);
    if(!user) notFound();

    return(
        <div className="flex flex-col gap-6 w-full">
            <h1 className="text-4xl font-bold">
                Update user
            </h1>
            <div className="flex flex-col gap-6">
                {hasPermission(session.user, "user:update:profile") ? (
                    <ProfileSection user={user}/>
                ) : null}
                {hasPermission(session.user, "token:resend") ? (
                    <EmailSection user={user}/>
                ) : null}
                {hasPermission(session.user, "user:update:security") ? (
                    <SecuritySection user={user}/>
                ) : null}
                {hasPermission(session.user, "user:update:role") ? (
                    <RoleSection user={user}/>
                ) : null}
                {hasPermission(session.user, "user:delete") ? (                    
                    <DeleteUserSection user={user} disabled={session.user.id === user.id}/>
                ) : null}
            </div>
        </div>
    );
}