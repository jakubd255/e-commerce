import { getAuditLogsAdmin } from "@/db/queries/audit-logs";
import { requireAuth } from "@/lib/auth/session";
import { AuditLogSearchParams, parseAuditLogParams } from "./params";
import { columns } from "./columns";
import AuditLogsTableToolbar from "@/components/admin/audit-logs/audit-logs-table-toolbar";
import AdminTablePageLayout from "@/components/admin/table-page-layout";

interface Props {
    searchParams: Promise<AuditLogSearchParams>;
};

export default async function AdminAuditLogsPage({searchParams}: Props) {
    await requireAuth("audit:read");

    const params = await searchParams;
    const parsedParams = parseAuditLogParams(params);

    const {rows, total} = await getAuditLogsAdmin(parsedParams);

    return(
        <AdminTablePageLayout
            title="Audit logs"
            toolbar={<AuditLogsTableToolbar/>}
            columns={columns}
            data={rows}
            totalCount={total}
            page={parsedParams.page}
            pageSize={parsedParams.pageSize}
        />
    );
}