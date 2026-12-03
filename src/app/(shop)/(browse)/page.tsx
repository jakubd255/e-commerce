import { getProducts } from "@/db/queries/products";
import { ShopListingLayout } from "@/components/shop/products/shop-listing-layout";
import { parseProductParams, ProductSearchParams } from "./params";

interface Props {
    searchParams: Promise<ProductSearchParams>;
};

export default async function ShopPage({searchParams}: Props) {
    const params = await searchParams;
    const parsed = parseProductParams(params);

    const {page, pageSize} = parsed;
    const {rows, total} = await getProducts(parsed);
    
    const header = (
        <h1 className="text-4xl font-bold">
            Shop
        </h1>
    );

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