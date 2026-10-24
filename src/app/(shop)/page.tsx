import { getProducts } from "@/db/queries/products";
import { parseProductParams, ProductSearchParams } from "./params";
import ProductCard from "@/components/shop/product-card";

interface Props {
    searchParams: Promise<ProductSearchParams>;
};

export default async function ShopPage({searchParams}: Props) {
    const params = await searchParams;
    const parsedParams = parseProductParams(params);

    const products = await getProducts(parsedParams);

    return(
        <div className="flex flex-col gap-3 items-center w-full">
            <h1 className="text-4xl font-bold">
                Shop
            </h1>
            <div className="grid gap-5 mt-10 w-full justify-center grid-cols-[repeat(auto-fit,360px)]">
                {products.map((product, index) => (
                    <ProductCard product={product} key={index}/>
                ))}
            </div>
        </div>
    );
}