import Link from "next/link";
import { Button } from "@/components/ui/button";
import AddToBasketButton from "./add-to-basket-button";

interface Props {
    href: string;
    productId: string;
    variant?: {
        id: string; 
        stock: number 
    }
}

export default function ProductCardButton({href, productId, variant}: Props) {
    if(!variant)  return(
        <Button variant="outline" className="w-full" asChild>
            <Link href={href}>
                Select option
            </Link>
        </Button>
    );
    
    else return(
        <AddToBasketButton
            productId={productId}
            variantId={variant.id}
            disabled={variant.stock < 1}
            className="w-full"
        >
            {variant.stock < 1 ? "Out of stock" : "Add to basket"}
        </AddToBasketButton>
    );
}