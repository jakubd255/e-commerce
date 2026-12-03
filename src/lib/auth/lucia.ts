import { Lucia } from "lucia";
import { adapter } from "@/db";
import { User } from "@/db/schema/users";

declare module "lucia" {
    interface Register {
        Lucia: typeof lucia;
        DatabaseUserAttributes: User;
    }
}

const lucia = new Lucia(adapter, {
    sessionCookie: {
        expires: false,
        attributes: {
            sameSite: "lax",
            path: "/",
            secure: process.env.NODE_ENV === "production"
        }
    },
    getUserAttributes(databaseUserAttributes) {
        return {
            id: databaseUserAttributes.id,
            name: databaseUserAttributes.name,
            email: databaseUserAttributes.email,
            pendingEmail: databaseUserAttributes.pendingEmail,
            verified: databaseUserAttributes.verified,
            hasPassword: !!databaseUserAttributes.password,
            role: databaseUserAttributes.role,
            blocked: databaseUserAttributes.blocked,
            defaultShippingAddressId: databaseUserAttributes.defaultShippingAddressId,
            defaultBillingAddressId: databaseUserAttributes.defaultBillingAddressId,
            createdAt: databaseUserAttributes.createdAt
        }
    }
});
export default lucia;