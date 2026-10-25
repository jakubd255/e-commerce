import deleteCartItemAction from "@/actions/cart/delete-cart-item";
import { Button } from "@/components/ui/button";
import { handleActionResult } from "@/lib/utils/action-result";
import { X } from "lucide-react";
import { useTransition } from "react";

interface Props {
    id: string;
}

export default function DeleteBasketItemButton({id}: Props) {
    const [pending, startTransition] = useTransition();

    const handleDeleteItem = () => startTransition(async () => {
        const result = await deleteCartItemAction(id);
        handleActionResult(result);
    });

    return(
        <Button 
            variant="ghost" 
            size="icon" 
            onClick={handleDeleteItem}
            disabled={pending}
        >
            <X className="size-4"/>
        </Button>
    );
}