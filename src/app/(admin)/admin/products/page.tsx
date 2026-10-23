import AdminTablePageLayout from "@/components/admin/table-page-layout";
import { parseProductParams, ProductSearchParams } from "./params";
import { countProducts, getProducts } from "@/db/queries/products";
import { columns } from "./columns";
import ProductsTableToolbar from "@/components/admin/products/products-table-toolbar";

interface Props {
    searchParams: Promise<ProductSearchParams>;
};

export default async function AdminProductsPage({searchParams}: Props) {
    const params = await searchParams;
    const parsedParams = parseProductParams(params);

    const [products, count] = await Promise.all([
        getProducts(parsedParams, "all"),
        countProducts(parsedParams, "all")
    ]);

    return(
        <AdminTablePageLayout
            title="Products"
            toolbar={<ProductsTableToolbar/>}
            columns={columns}
            data={products}
            totalCount={count}
            page={parsedParams.page}
            pageSize={parsedParams.pageSize}
        />
    );
}