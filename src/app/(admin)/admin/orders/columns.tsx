"use client";

import OrderActionsDropdown from "@/components/admin/orders/order-actions-dropdown";
import DataTableColumnHeader from "@/components/data-table/data-table-column-header";
import { Order } from "@/db/schema/orders";
import { formatDateTimeShort } from "@/lib/utils/date-format";
import { ColumnDef } from "@tanstack/react-table";


export const columns: ColumnDef<Order>[] = [
    {
        accessorKey: "id",
        header: "Id",
    },
    {
        accessorKey: "number",
        header: () => (<DataTableColumnHeader accessorKey="number" label="Number"/>),
    },
    {
        accessorKey: "email",
        header: () => (<DataTableColumnHeader accessorKey="email" label="E-mail"/>),
    },
    {
        accessorKey: "status",
        header: () => (<DataTableColumnHeader accessorKey="status" label="Status"/>),
    },
    {
        accessorKey: "createdAt",
        header: () => (<DataTableColumnHeader accessorKey="createdAt" label="Created at"/>),
        cell: ({row}) => formatDateTimeShort(row.original.createdAt)
    },
    {
        id: "actions",
        cell: ({row}) => (<OrderActionsDropdown row={row}/>)
    }
];