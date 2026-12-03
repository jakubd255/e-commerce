import ShopBreadcrumbs from "@/components/shop/products/shop-breadcrumbs";
import { ShopListingLayout } from "@/components/shop/products/shop-listing-layout";
import { getProducts } from "@/db/queries/products";
import { getCategoryBreadcrumbs } from "@/lib/shop/categories/tree";
import { parseProductParams, ProductSearchParams } from "../../params";
import { cache } from "react";
import { Metadata } from "next";

interface Props {
    params: Promise<{path?: string[]}>;
    searchParams: Promise<ProductSearchParams>;
}

const getCrumbs = cache(async (categoryPath?: string) => {
    return getCategoryBreadcrumbs(categoryPath);
});

export async function generateMetadata({params}: Pick<Props, "params">): Promise<Metadata> {
    const {path} = await params;
    const crumbs = await getCrumbs(path?.join("/"));
    const current = crumbs[crumbs.length - 1];

    return {title: current.label};
}

export default async function ShopCategoryPage(props: Props) {
    const [{path}, searchParams] = await Promise.all([props.params, props.searchParams]);
    const parsed = parseProductParams({...searchParams});

    const categoryPath = path?.join("/");

    const {page, pageSize} = parsed;
    const {rows, total} = await getProducts({...parsed, categoryPath});
    
    const crumbs = await getCrumbs(categoryPath);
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