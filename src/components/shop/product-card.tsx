import { ProductListItem } from "@/db/queries/products";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatPriceFrom } from "@/lib/shop/products/format";
import Link from "next/link";

interface Props {
    product: ProductListItem;
}

export default function ProductCard({product}: Props) {
    const href = `/product/${product.slug}`;

    return(
        <Card className="mx-auto w-full max-w-90 pt-0 overflow-hidden">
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
                <Button variant="outline" className="w-full">
                    Add to basket
                </Button>
            </CardFooter>
        </Card>
    );
}