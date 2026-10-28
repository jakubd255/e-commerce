import { ProductListItem } from "@/db/queries/products";
import ProductCard from "./product-card";

interface Props {
    products: ProductListItem[];
}

export default function ProductsGrid({products}: Props) {
    if(products.length === 0) return null;

    return(
        <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5">
            {products.map((product, index) => (
                <ProductCard product={product} key={index}/>
            ))}
        </div>
    );
}