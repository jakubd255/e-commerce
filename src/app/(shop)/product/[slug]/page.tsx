import { CounterButton } from "@/components/ui/counter-button";
import { Button } from "@/components/ui/button";
import { getProductBySlug } from "@/db/queries/products";
import { formatPriceFrom } from "@/lib/shop/products/format";
import { notFound } from "next/navigation";
import ProductImagesGallery from "@/components/shop/product-images-gallery";

interface Props {
    params: Promise<{slug: string}>;
}

export default async function ProductPage({params}: Props) {
    const {slug} = await params;
    const product = await getProductBySlug(slug);
    if(!product) {
        notFound();
    }

    return(
        <div className="flex gap-20 items-start">
            <div className="flex flex-col gap-3">
                {product.images.length && (
                    <ProductImagesGallery images={product.images}/>
                )}
            </div>
            <div className="flex flex-col gap-3">
                <h1 className="text-4xl font-bold">
                    {product.name}
                </h1>
                <span className="text-2xl font-extrabold">
                    {formatPriceFrom(product.priceMin, product.priceMax)}
                </span>
                <span>
                    Stock: <b>{product.variants.at(0)?.stock}</b>
                </span>
                <p className="max-w-150 text-wrap whitespace-pre-line">
                    {product.description}
                </p>
                <div className="flex gap-3">
                    <CounterButton max={10}/>
                    <Button variant="outline">
                        Add to basket
                    </Button>
                </div>
            </div>
        </div>
    );
}