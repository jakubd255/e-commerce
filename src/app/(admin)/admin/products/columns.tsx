"use client";

import ProductActionsDropdown from "@/components/admin/products/product-actions-dropdown";
import DataTableColumnHeader from "@/components/data-table/data-table-column-header";
import { Badge } from "@/components/ui/badge";
import { ProductListItem } from "@/db/queries/products";
import { formatPriceFrom } from "@/lib/shop/products/format";
import { formatDateTimeShort } from "@/lib/utils/date-format";
import { ColumnDef } from "@tanstack/react-table";

export const columns: ColumnDef<ProductListItem>[] = [
    {
        header: "Image",
        cell: ({row}) => row.original.images.length > 0 && (
            <img
                src={row.original.images[0].url}
                alt={row.original.name}
                className="h-12 w-12 rounded object-cover"
            />
        )
    },
    {
        accessorKey: "name",
        header: () => (<DataTableColumnHeader accessorKey="name" label="Name"/>)
    },
    {
        accessorKey: "categoryPath",
        header: () => (<DataTableColumnHeader accessorKey="categoryPath" label="Category"/>),
        cell: ({row}) => row.original.category.path
    },
    {
        id: "price",
        header: () => (<DataTableColumnHeader accessorKey="price" label="Price"/>),
        cell: ({row}) => formatPriceFrom(row.original.priceMin, row.original.priceMax)
    },
    {
        header: "Variants",
        cell: ({row}) => row.original.variantCount
    },
    {
        header: "Stock",
        cell: ({row}) => row.original.stock
    },
    {
        header: "Status",
        cell: ({row}) => (
            <Badge variant={row.original.active ? "default" : "outline"}>
                {row.original.active ? "Visible" : "Hidden"}
            </Badge>
        )
    },
    {
        accessorKey: "createdAt",
        header: () => (<DataTableColumnHeader accessorKey="createdAt" label="Created at"/>),
        cell: ({row}) => formatDateTimeShort(row.original.createdAt)
    },
    {
        id: "actions",
        cell: ({row}) => (<ProductActionsDropdown row={row}/>)
    }
];