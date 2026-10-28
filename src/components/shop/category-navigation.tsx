import { getCategoriesTree } from "@/lib/shop/categories/tree";
import { Button } from "../ui/button";
import Link from "next/link";

export default async function CategoryNavigation() {
    const categories = await getCategoriesTree();

    return(
        <div className="flex gap-1">
            {categories.map((category, index) => (
                <Button variant="ghost" key={index} asChild>
                    <Link href={`/category/${category.path}`}>
                        {category.name}
                    </Link>
                </Button>
            ))}
        </div>
    );
}