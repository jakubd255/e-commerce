import { BaseTableToolbar } from "@/components/admin/base-table-toolbar";
import DataTableFilterMulti from "@/components/data-table/data-table-filter-multi";
import { STATUS_LABELS } from "@/lib/shop/orders/status";

export default function OrdersTableToolbar() {
    return(
        <BaseTableToolbar resetKeys={["status"]}>
            <DataTableFilterMulti 
                accessorKey="status" 
                label="Status" 
                data={Object.entries(STATUS_LABELS).map(([value, label]) => ({ value, label }))}
            />
        </BaseTableToolbar>
    );
}