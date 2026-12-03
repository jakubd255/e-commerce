import ProductForm from "@/components/admin/products/product-form";
import { getCategories } from "@/db/queries/categories";
import { getProductById } from "@/db/queries/products";
import { requireAuth } from "@/lib/auth/session";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
    title: "Update product"
}

interface Props {
    params: Promise<{id: string}>;
}

export default async function AdminProductEditPage({params}: Props) {
    await requireAuth("product:update");

    const {id} = await params;
    const [product, categories] = await Promise.all([
        getProductById(id), 
        getCategories()
    ]);
    if(!product) notFound();

    return(
        <div className="flex flex-col gap-6 w-full">
            <h1 className="text-4xl font-bold">
                Edit product
            </h1>
            <ProductForm categories={categories} product={product}/>
        </div>
    );
}