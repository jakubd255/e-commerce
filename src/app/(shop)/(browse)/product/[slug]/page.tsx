import { getProductBySlug } from "@/db/queries/products";
import { notFound } from "next/navigation";
import ProductImagesGallery from "@/components/shop/products/product-images-gallery";
import VariantPurchase from "@/components/shop/products/variant-purchase";
import { getCategoryBreadcrumbs } from "@/lib/shop/categories/tree";
import ShopBreadcrumbs from "@/components/shop/products/shop-breadcrumbs";
import { cache } from "react";
import { Metadata } from "next";

interface Props {
    params: Promise<{slug: string}>;
}

const getProduct = cache(async (slug: string) => {
    return await getProductBySlug(slug);
});

export async function generateMetadata({params}: Pick<Props, "params">): Promise<Metadata> {
    const {slug} = await params;
    const product = await getProduct(slug);

    if(!product) return {title: "Product not found"};
    return {title: product.name};
}

export default async function ProductPage({params}: Props) {
    const {slug} = await params;
    const product = await getProduct(slug);
    if(!product) notFound();

    const crumbs = await getCategoryBreadcrumbs(product.category.path);

    return(
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 items-stretch lg:flex-row lg:gap-12 lg:items-start">
            <div className="w-full lg:w-1/2 lg:max-w-xl lg:shrink-0">
                {product.images.length > 0 && (
                    <ProductImagesGallery images={product.images}/>
                )}
            </div>
            <div className="flex flex-col gap-3 min-w-0 lg:flex-1">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-wrap">
                    {product.name}
                </h1>
                <ShopBreadcrumbs
                    crumbs={crumbs}
                    className="text-base lg:text-xl"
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