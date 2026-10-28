import { getProductBySlug } from "@/db/queries/products";
import { notFound } from "next/navigation";
import ProductImagesGallery from "@/components/shop/product-images-gallery";
import VariantPurchase from "@/components/shop/variant-purchase";
import Link from "next/link";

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
                <h2 className="text-xl">
                    Category: {" "}
                    <Link className="hover:underline" href={`/category/${product.category.path}`}>
                        {product.category.name}
                    </Link>
                </h2>
                <p className="max-w-150 text-wrap whitespace-pre-line">
                    {product.description}
                </p>
                <VariantPurchase product={product}/>
            </div>
        </div>
    );
}