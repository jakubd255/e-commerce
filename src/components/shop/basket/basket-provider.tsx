"use client";

import { CartItemExtended } from "@/db/schema/cart-items";
import { useFormList } from "@/lib/hooks/use-form-list";
import { createContext, useContext } from "react";

interface ContextValueType {
    items: CartItemExtended[];
}

interface ContextType extends ContextValueType{
    addItem: (item: CartItemExtended) => void;
    updateItemQuantity: (id: string, quantity: number) => void;
    deleteItem: (id: string) => void;
}

const BasketContext = createContext<ContextType | undefined>(undefined);

export const BasketProvider = ({children, value}: React.PropsWithChildren<{value: ContextValueType}>) => {
    const {items, add, updateByField, removeByField} = useFormList(value.items);
    
    const addItem = (item: CartItemExtended) => {
        const found = items.find(i => i.variantId === item.variantId);

        if(found) updateByField(found.id, item, "id");
        else add(item);
    }

    const updateItemQuantity = (id: string, quantity: number) => {
        if(quantity <= 0) deleteItem(id);
        else updateByField(id, {quantity}, "id");
    }

    const deleteItem = (id: string) => {
        removeByField(id, "id");
    }
    
    return(
        <BasketContext.Provider value={{items, addItem, updateItemQuantity, deleteItem}}>
            {children}
        </BasketContext.Provider>
    );
}

export const useBasket = () => {
    const context = useContext(BasketContext);
    if (context === undefined) {
        throw new Error("useBasket must be used within BasketProvider");
    }
    return context;
}