import { Category } from "@/db/schema/categories";
import SelectInput, { SelectInputProps } from "@/components/kit/form/select-input";
import { SelectField } from "@/components/kit/form/fields";

interface CategoryOptionsProps {
    categories: Category[];
    excludeIds?: string[];
}

const toOptions = (categories: Category[], excludeIds: string[] = []) =>
    categories
        .filter(c => !excludeIds.includes(c.id))
        .map(c => ({value: c.id, label: c.path}));

export function CategorySelect({ categories, excludeIds, ...props }:
    CategoryOptionsProps & Omit<SelectInputProps, "options">) {
    return <SelectInput options={toOptions(categories, excludeIds)} {...props} />;
}

export function CategoryField({categories, excludeIds, ...props}:
    CategoryOptionsProps & Omit<React.ComponentProps<typeof SelectField>, "options">) {
    return <SelectField options={toOptions(categories, excludeIds)} {...props} />;
}