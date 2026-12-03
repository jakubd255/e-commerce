import AdminTablePageLayout from "@/components/admin/table-page-layout";
import { parseProductParams, ProductSearchParams } from "./params";
import { getProducts } from "@/db/queries/products";
import { columns } from "./columns";
import ProductsTableToolbar from "@/components/admin/products/products-table-toolbar";
import { requireAuth } from "@/lib/auth/session";

interface Props {
    searchParams: Promise<ProductSearchParams>;
};

export default async function AdminProductsPage({searchParams}: Props) {
    await requireAuth("admin:access");
    
    const params = await searchParams;
    const parsedParams = parseProductParams(params);

    const {rows, total} = await getProducts(parsedParams, "all");

    return(
        <AdminTablePageLayout
            title="Products"
            toolbar={<ProductsTableToolbar/>}
            columns={columns}
            data={rows}
            totalCount={total}
            page={parsedParams.page}
            pageSize={parsedParams.pageSize}
        />
    );
}