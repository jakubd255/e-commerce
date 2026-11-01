"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ShoppingBasket } from "lucide-react";

interface Props extends React.ComponentProps<typeof Button> {
    count: number;
}

export default function BasketTrigger({count, ...props}: Props) {
    return(
        <Button 
            variant="outline" 
            size="icon" 
            className="relative" 
            aria-label={count ? `Basket, ${count} items` : "Basket"}
            {...props}
        >
            <ShoppingBasket className="w-4 h-4"/>
            {count > 0 && (
                <Badge className="absolute -top-2 -right-2 h-4 min-w-4 rounded-full px-1 text-[10px] tabular-nums">
                    {count > 99 ? "99+" : count}
                </Badge>
            )}
        </Button>
    );
}