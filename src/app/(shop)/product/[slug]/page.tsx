import { getProductBySlug } from "@/db/queries/products";
import { notFound } from "next/navigation";
import ProductImagesGallery from "@/components/shop/products/product-images-gallery";
import VariantPurchase from "@/components/shop/products/variant-purchase";
import { getCategoryBreadcrumbs } from "@/lib/shop/categories/tree";
import ShopBreadcrumbs from "@/components/shop/products/shop-breadcrumbs";

interface Props {
    params: Promise<{slug: string}>;
}

export default async function ProductPage({params}: Props) {
    const {slug} = await params;
    const product = await getProductBySlug(slug);
    if(!product) notFound();

    const crumbs = await getCategoryBreadcrumbs(product.category.path);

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
                <ShopBreadcrumbs
                    crumbs={crumbs}
                    className="text-xl"
                    enableLastHref
                />
                <p className="max-w-150 text-wrap whitespace-pre-line">
                    {product.description}
                </p>
                <VariantPurchase product={product}/>
            </div>
        </div>
    );
}