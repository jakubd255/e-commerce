import { getProducts } from "@/db/queries/products";
import ProductCard from "@/components/shop/product-card";
import { parseProductParams, ProductSearchParams } from "../(admin)/admin/products/params";
import ProductSortSelect from "@/components/shop/products-sort-select";

interface Props {
    searchParams: Promise<ProductSearchParams>;
};

export default async function ShopPage({searchParams}: Props) {
    const params = await searchParams;
    const parsedParams = parseProductParams(params);

    const products = await getProducts(parsedParams);

    return(
        <div className="flex w-full max-w-250 flex-col gap-10">
            <div className="flex justify-between items-center w-full">
                <span className="text-4xl font-bold">
                    Shop
                </span>
                <ProductSortSelect/>
            </div>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5">
                {products.map((product, index) => (
                    <ProductCard product={product} key={index}/>
                ))}
            </div>
        </div>
    );
}