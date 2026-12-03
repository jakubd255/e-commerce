import { columns } from "./columns";
import { getUsersAdmin } from "@/db/queries/users";
import { requireAuth } from "@/lib/auth/session";
import UsersTableToolbar from "@/components/admin/users/users-table-toolbar";
import { parseUserParams, UserSearchParams } from "./params";
import AdminTablePageLayout from "@/components/admin/table-page-layout";

interface Props {
    searchParams: Promise<UserSearchParams>;
};

export default async function AdminUsersPage({searchParams}: Props) {
    await requireAuth("user:read");

    const params = await searchParams;
    const parsedParams = parseUserParams(params);

    const {rows, total} = await getUsersAdmin(parsedParams);

    return(
        <AdminTablePageLayout
            title="Users"
            toolbar={<UsersTableToolbar/>}
            columns={columns}
            data={rows}
            totalCount={total}
            page={parsedParams.page}
            pageSize={parsedParams.pageSize}
        />
    );
}