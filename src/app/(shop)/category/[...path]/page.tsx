import ShopBreadcrumbs from "@/components/shop/shop-breadcrumbs";
import { ShopListingLayout } from "@/components/shop/shop-listing-layout";
import { getProducts } from "@/db/queries/products";
import { buildBreadcrumbs, getCategoriesTree } from "@/lib/shop/categories/tree";
import { parseProductParams, ProductSearchParams } from "../../params";

interface Props {
    params: Promise<{path?: string[]}>;
    searchParams: Promise<ProductSearchParams>;
};

export default async function ShopCategoryPage(props: Props) {
    const [{path}, searchParams] = await Promise.all([props.params, props.searchParams]);
    const parsed = parseProductParams({...searchParams});

    const categoryPath = path?.join("/");

    const {page, pageSize} = parsed;
    const {rows, total} = await getProducts({...parsed, categoryPath});
    
    const categories = await getCategoriesTree();
    const crumbs = buildBreadcrumbs(categories, categoryPath);

    const header = <ShopBreadcrumbs crumbs={crumbs}/>;

    return(
        <ShopListingLayout
            header={header}
            products={rows}
            total={total}
            page={page}
            pageSize={pageSize}
        />
    );
}