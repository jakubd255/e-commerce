import { AuditAction, auditLogs } from "../schema/audit-logs";
import { getClientIp, getDeviceInfo } from "@/lib/auth/session";
import db from "..";
import { parseAuditLogParams } from "@/app/(admin)/admin/audit-logs/params";
import { buildAuditLogSearchWhere, getAuditLogOrderBy } from "../filters/audit-logs";
import { countTableRows } from "../filters/generic";
import { Executor, newId, one } from "../utils/helpers";

const createAuditLog = async (
    actorId: string | null, 
    targetUserId: string | null, 
    action: AuditAction, 
    metadata?: Record<string, unknown> | null,
    exec: Executor = db
) => {
    const id = newId();
    const device = await getDeviceInfo();
    const ip = await getClientIp();

    return one(await exec
        .insert(auditLogs)
        .values({id, actorId, targetUserId, action, metadata, device, ip})
        .returning());
}

export const logLogInSuccess = async (actorId: string, exec: Executor = db) => {
    return createAuditLog(actorId, null, "LOGIN_SUCCESS", null, exec);
}

export const logLogInFailed = async (actorId: string | null, email: string, exec: Executor = db) => {
    return createAuditLog(actorId, null, "LOGIN_FAILED", {email}, exec);
}

export const logPasswordResetRequest = async (userId: string, exec: Executor = db) => {
    return createAuditLog(userId, userId, "PASSWORD_RESET_REQUEST", null, exec);
}

export const logPasswordResetSuccess = async (userId: string, exec: Executor = db) => {
    return createAuditLog(userId, userId, "PASSWORD_RESET_SUCCESS", null, exec);
}

export const logRoleChange = async (adminId: string, targetUserId: string, fromRole: string, toRole: string, exec: Executor = db) => {
    return createAuditLog(adminId, targetUserId, "ROLE_CHANGED", {fromRole, toRole}, exec);
}

export const logUserBlocked = async (adminId: string, targetUserId: string, exec: Executor = db) => {
    return createAuditLog(adminId, targetUserId, "USER_BLOCKED", null, exec);
}

export const logUserUnlocked = async (adminId: string, targetUserId: string, exec: Executor = db) => {
    return createAuditLog(adminId, targetUserId, "USER_UNLOCKED", null, exec);
}

export const logUserDeleted = async (adminId: string, targetUserId: string, exec: Executor = db) => {
    return createAuditLog(adminId, targetUserId, "USER_DELETED", null, exec);
}

export const logForceLogout = async (adminId: string, targetUserId: string, exec: Executor = db) => {
    return createAuditLog(adminId, targetUserId, "FORCE_LOGOUT", null, exec);
}

export const logEmailChange = async (userId: string, oldEmail: string, newEmail: string, exec: Executor = db) => {
    return createAuditLog(userId, userId, "EMAIL_CHANGED", {oldEmail, newEmail}, exec);
}

export const getAuditLogs = async (exec: Executor = db) => {
    return await exec.query.auditLogs.findMany();
}

export const getAuditLogsAdmin = async (params: ReturnType<typeof parseAuditLogParams>) => {
    const [rows, total] = await Promise.all([
        db.query.auditLogs.findMany({
            where: buildAuditLogSearchWhere(params),
            limit: params.pageSize,
            offset: (params.page - 1) * params.pageSize,
            orderBy: getAuditLogOrderBy(params.sortField, params.sortOrder),
        }),
        countTableRows(db, auditLogs, buildAuditLogSearchWhere(params))
    ]);
    return {rows, total};
};