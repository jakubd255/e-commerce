import AdminTablePageLayout from "@/components/admin/table-page-layout";
import { getCategoriesAdmin } from "@/db/queries/categories";
import { columns } from "./columns";
import CategoriesTableToolbar from "@/components/admin/categories/categories-table-toolbar";
import { CategorySearchParams, parseCategoryParams } from "./params";
import { requireAuth } from "@/lib/auth/session";

interface Props {
    searchParams: Promise<CategorySearchParams>;
};

export default async function AdminCategoriesPage({searchParams}: Props) {
    await requireAuth("admin:access");
    
    const params = await searchParams;
    const parsedParams = parseCategoryParams(params);

    const categories = await getCategoriesAdmin(parsedParams);

    return(
        <AdminTablePageLayout
            title="Categories"
            toolbar={<CategoriesTableToolbar categories={categories}/>}
            columns={columns}
            data={categories}
            totalCount={categories.length}
            page={1}
            pageSize={parsedParams.pageSize}
        />
    );
}