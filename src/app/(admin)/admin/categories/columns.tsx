"use client";

import CategoryActionsDropdown from "@/components/admin/categories/categories-actions-dropdown";
import DataTableColumnHeader from "@/components/data-table/data-table-column-header";
import { Category } from "@/db/schema/categories";
import { formatDateTimeShort } from "@/lib/utils/date-format";
import { ColumnDef } from "@tanstack/react-table";

export const columns: ColumnDef<Category>[] = [
    {
        accessorKey: "name",
        header: () => (<DataTableColumnHeader accessorKey="name" label="Name"/>),
    },
    {
        accessorKey: "path",
        header: () => (<DataTableColumnHeader accessorKey="path" label="Path"/>),
    },
    {
        accessorKey: "createdAt",
        header: () => (<DataTableColumnHeader accessorKey="createdAt" label="Created at"/>),
        cell: ({row}) => formatDateTimeShort(row.original.createdAt)
    },
    {
        id: "actions",
        cell: ({row}) => (<CategoryActionsDropdown row={row}/>)
    }
];