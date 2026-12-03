import { requireAuth } from "@/lib/auth/session";
import { OrdersSearchParams, parseOrderParams } from "./params";
import { getOrdersAdmin } from "@/db/queries/orders";
import AdminTablePageLayout from "@/components/admin/table-page-layout";
import { columns } from "./columns";
import OrdersTableToolbar from "@/components/admin/orders/orders-table-toolbar";

interface Props {
    searchParams: Promise<OrdersSearchParams>;
}

export default async function AdminOrdersPage({searchParams}: Props) {
    await requireAuth("order:read");
    
    const params = await searchParams;
    const parsedParams = parseOrderParams(params);
    
    const {rows, total} = await getOrdersAdmin(parsedParams);
        
    return(
        <AdminTablePageLayout
            title="Orders"
            toolbar={<OrdersTableToolbar/>}
            columns={columns}
            data={rows}
            totalCount={total}
            page={parsedParams.page}
            pageSize={parsedParams.pageSize}
        />
    );
}