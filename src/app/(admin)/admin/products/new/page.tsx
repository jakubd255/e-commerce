import ProductForm from "@/components/admin/products/product-form";
import { getCategories } from "@/db/queries/categories";

export default async function AddProductPage() {
    const categories = await getCategories();

    return(
        <div className="flex flex-col gap-6 w-full">
            <h1 className="text-4xl font-bold">
                Add product
            </h1>
            <ProductForm categories={categories}/>
        </div>
    );
}