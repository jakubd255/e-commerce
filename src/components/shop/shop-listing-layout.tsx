import { ProductListItem } from "@/db/queries/products";
import ProductSortSelect from "./products-sort-select";
import ProductsGrid from "./products-grid";
import ProductsCount from "./products-count";
import { PaginationWithLinks } from "../ui/pagination-with-links";

interface Props {
    header: React.ReactNode;
    products: ProductListItem[];
    page: number;
    pageSize: number;
    total: number;
}

export function ShopListingLayout({header, products, page, pageSize, total}: Props) {
    return(
        <div className="flex w-full max-w-250 flex-col gap-10">
            <div className="flex justify-between items-end w-full">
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