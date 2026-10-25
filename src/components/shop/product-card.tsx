import { ProductListItem } from "@/db/queries/products";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPriceFrom } from "@/lib/shop/products/format";
import Link from "next/link";
import ProductCardButton from "./product-card-button";

interface Props {
    product: ProductListItem;
}

export default function ProductCard({product}: Props) {
    const href = `/product/${product.slug}`;
    const [first] = product.variants;
    const single = product.variants.length === 1 ? {id: first.id, stock: first.stock} : undefined;

    return(
        <Card className="mx-auto w-full max-w-80 pt-0 overflow-hidden">
            <Link href={href}>
                {product.images.length && (
                    <img
                        src={product.images[0].url}
                        className="aspect-square w-full object-cover"
                    />
                )}
            </Link>
            <CardHeader>
                <Link href={href} className="block min-w-0">
                    <CardTitle className="truncate">
                        {product.name}
                    </CardTitle>
                </Link>
                <CardDescription>
                    <small>
                        {product.category.name}
                    </small>
                </CardDescription>
                <CardDescription>
                    {formatPriceFrom(product.priceMin, product.priceMax)}
                </CardDescription>
            </CardHeader>
            <CardFooter>
                <ProductCardButton 
                    productId={product.id} 
                    href={href} 
                    variant={single}
                />
            </CardFooter>
        </Card>
    );
}