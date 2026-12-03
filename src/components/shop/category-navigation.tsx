import { Button } from "../ui/button";
import Link from "next/link";
import { CategoryLink } from "./mobile-category-navigation";

export default async function CategoryNavigation({categories}: {categories: CategoryLink[]}) {
    return(
        <div className="hidden md:flex gap-1">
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