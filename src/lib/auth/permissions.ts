import { User } from "lucia";

export const ROLES = ["USER", "MANAGER", "ADMIN"] as const;

export const PERMISSIONS = [
    "admin:access",
    "user:read",
    "user:update:profile",
    "user:update:security",
    "user:update:role",
    "user:delete",
    "session:terminate",
    "token:resend",
    "oauth:read",
    "oauth:disconnect",
    "audit:read",
    "category:create",
    "category:update",
    "category:delete",
    "product:create",
    "product:update",
    "product:delete",
    "order:read:all",
    "order:update"
] as const;

export type Role = typeof ROLES[number];
export type Permission = typeof PERMISSIONS[number];

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
    USER: [],
    MANAGER: [
        "category:create",
        "category:update",
        "category:delete",
        "product:create",
        "product:update",
        "product:delete",
        "order:read:all",
        "order:update"
    ],
    ADMIN: [...PERMISSIONS]
};

export const hasPermission = (user: User | null | undefined, permission: Permission): boolean => {
    if(!user) return false;
    if(user.blocked) return false;

    const permissions = ROLE_PERMISSIONS[user.role] ?? [];
    return permissions.includes(permission);
}

export const hasAnyPermission = (user: User | null | undefined, permissions: Permission[]): boolean => {
    for(const permission of permissions) {
        if(hasPermission(user, permission)) return true;
    }
    return false;
}