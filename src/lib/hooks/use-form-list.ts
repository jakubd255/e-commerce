import { useState } from "react";

export const useFormList = <T extends object>(initial: T[] = []) => {
    const [items, setItems] = useState(initial);

    const update = (index: number, patch: Partial<T>) =>
        setItems(prev => prev.map((item, i) => (i === index ? {...item, ...patch} : item)));

    const add = (item: T) => setItems(prev => [...prev, item]);
    const remove = (index: number) => setItems(prev => prev.filter((_, i) => i !== index));
    const reset = () => setItems(initial);

    return {items, update, add, remove, replace: setItems, reset};
}