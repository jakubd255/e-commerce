"use client";

import useTableQuery from "@/lib/hooks/use-table-query";
import SelectInput from "@/components/kit/form/select-input";

const OPTIONS = [
    {
        value: "default",
        label: "Default sorting",
        sort: null
    },
    {
        value: "price-asc",
        label: "Price: low to high",
        sort: {
            field: "price", 
            order: "asc"
        }
    },
    {
        value: "price-desc",
        label: "Price: high to low",
        sort: {
            field: "price", 
            order: "desc"
        }
    },
    {
        value: "name-asc",
        label: "Name: A to Z",
        sort: {
            field: "name", 
            order: "asc"
        }
    },
    {
        value: "name-desc",
        label: "Name: Z to A",
        sort: {
            field: "name",
            order: "desc"
        }
    }
] as const;

export default function ProductSortSelect() {
    const {sort} = useTableQuery();

    const current = OPTIONS.find(o => o.sort && o.sort.field === sort.field && o.sort.order === sort.order)?.value ?? "default";

    const handleChange = (value: string) => {
        const option = OPTIONS.find(o => o.value === value);
        if(!option?.sort) return sort.set(null, null);
        sort.set(option.sort.field, option.sort.order);
    }

    return(
        <SelectInput
            className="w-full max-w-48"
            value={current}
            options={[...OPTIONS]}
            onValueChange={handleChange}
        />
    );
}