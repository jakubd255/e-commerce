"use client";

import restorckProductAction from "@/actions/products/restock-product";
import ActionDialog from "@/components/kit/action-dialog";
import { useDialogControl } from "@/components/kit/dialog-launcher";
import FormSubmitError from "@/components/kit/form/form-submit-error";
import { Input } from "@/components/ui/input";
import { ProductExtended } from "@/db/schema/products";
import { ProductVariant } from "@/db/schema/variants";
import { useFormAction } from "@/lib/hooks/use-form-action";
import { useFormList } from "@/lib/hooks/use-form-list";

interface Props {
    product: ProductExtended;
}

const variantLabel = (v: ProductVariant) => Object.values(v.options).join(" / ") || "Default";

export default function RestockProductDialog({product}: Props) {
    const {close} = useDialogControl();
    const [state, action, pending] = useFormAction(restorckProductAction, {onSuccess: close});

    const {items, update} = useFormList(product.variants.map(v => ({variantId: v.id, delta: ""})));

    const rows = product.variants.map((v, i) => {
        const delta = Number(items[i].delta) || 0;
        return {variant: v, index: i, delta, result: v.stock + delta};
    });

    const changed = rows.filter(r => r.delta !== 0);
    const invalid = rows.some(r => r.result < 0);

    const payload = items.filter(i => i.delta.trim() !== "");

    return(
        <ActionDialog 
            title="Adjust product"
            description={product.name}
            action={action}
            pending={pending}
            disabled={changed.length === 0 || invalid}
        >
            <input type="hidden" name="productId" value={product.id} hidden/>
            <input type="hidden" name="items" value={JSON.stringify(payload)} hidden/>
            <div className="flex flex-col gap-2 max-h-80 overflow-y-auto">
                {rows.map(({variant, index, result}) => (
                    <div 
                        key={variant.id} 
                        className="grid grid-cols-[1fr_5rem_4rem] items-center gap-3"
                    >
                        <div className="min-w-0">
                            <p className="truncate text-sm font-medium">
                                {variantLabel(variant)}
                            </p>
                            <p className="truncate text-xs text-muted-foreground">
                                {variant.sku} · now: {variant.stock}
                            </p>
                        </div>
                        <Input
                            type="number"
                            step={1}
                            placeholder="±0"
                            aria-label={`Change for ${variantLabel(variant)}`}
                            value={items[index].delta}
                            onChange={e => update(index, {delta: e.target.value})}
                        />
                        <span className={result < 0 ? "text-sm text-destructive" : "text-sm text-muted-foreground"}>
                            → {result}
                        </span>
                    </div>
                ))}
            </div>
            <FormSubmitError errors={state?.errors?.items}/>
        </ActionDialog>
    );
}