import ProductSortSelect from "./products-sort-select";
import ProductsGrid from "./products-grid";
import ProductsCount from "./products-count";
import { PaginationWithLinks } from "@/components/ui/pagination-with-links";
import { ProductExtended } from "@/db/schema/products";

interface Props {
    header: React.ReactNode;
    products: ProductExtended[];
    page: number;
    pageSize: number;
    total: number;
}

export function ShopListingLayout({header, products, page, pageSize, total}: Props) {
    return(
        <div className="flex w-full flex-col gap-10">
            <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex flex-col gap-3">
                    {header}
                    <ProductsCount page={page} pageSize={pageSize} total={total}/>
                </div>
                <ProductSortSelect/>
            </div>
            <ProductsGrid products={products}/>
            {total > products.length && (
                <PaginationWithLinks
                    page={page}
                    totalCount={total}
                    pageSize={pageSize}
                />
            )}
        </div>
    );
}