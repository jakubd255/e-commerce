"use client";

import { TextareaField, TextField } from "@/components/kit/form/fields";
import { FieldGroup, Form } from "@/components/kit/form/form";
import { CategoryField } from "../categories/category-field";
import { Category } from "@/db/schema/categories";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import Section from "@/components/kit/section";
import { Separator } from "@/components/ui/separator";
import { generateSlug } from "@/lib/shop/products/slug";
import { useFormValues } from "@/lib/hooks/use-form-values";
import { useRef } from "react";
import { useFormList } from "@/lib/hooks/use-form-list";
import { buildVariants, EMPTY_VARIANT, OptionDef, VariantRow } from "@/lib/shop/products/variants";
import VariantsEditor from "./variants-editor";
import { useFormAction } from "@/lib/hooks/use-form-action";
import addProductAction from "@/actions/products/add-product";
import FormSubmitButton from "@/components/kit/form/form-submit-button";
import { definePolicy, FILE_POLICIES } from "@/lib/upload/policy";
import useFileInput from "@/lib/upload/use-file-input";
import FileGallery from "@/components/kit/file-input/file-gallery";
import { ProductVariant } from "@/db/schema/variants";
import { Product } from "@/db/schema/products";
import updateProductAction from "@/actions/products/update-product";
import { useRouter } from "next/navigation";

interface Props {
    product?: Product & {category: Category, variants: ProductVariant[]}
    categories: Category[];
}

export default function ProductForm({product, categories}: Props) {
    const router = useRouter();

    const {values, set, bind} = useFormValues({
        name: product?.name ?? "", 
        slug: product?.slug ?? "", 
        categoryId: product?.categoryId ?? categories.at(0)?.id ?? "", 
        description: product?.description ?? ""
    });
    const slugEdited = useRef(false);

    const optionDefs = useFormList<OptionDef>([]);
    const variants = useFormList<VariantRow>(
        product?.variants.map((variant) => ({
            ...variant,
            price: String(variant.price/100),
            stock: String(variant.stock)
        })) ?? [EMPTY_VARIANT]
    );

    const handleOptionsChange = (next: OptionDef[]) => {
        optionDefs.replace(next);
        variants.replace(buildVariants(next, variants.items));
    }

    const handleEditName = (value: string) => {
        set("name", value);
        if(!slugEdited.current) set("slug", generateSlug(value));
    }

    const handleEditSlug = (value: string) => {
        slugEdited.current = value !== "";
        set("slug", value);
    }

    const policy = definePolicy(FILE_POLICIES.images, {transport: "auto"});
    const fileInput = useFileInput(product?.images ?? [], policy, {scope: "gallery"});

    const onSuccess = () => router.push("/admin/products");

    const [state, action, pending] = useFormAction(product ? updateProductAction : addProductAction, {onSuccess});
    
    return(
        <div className="max-w-200">
            <Form action={action}>
                <Section title="Basics">
                    <FieldGroup>
                        <TextField
                            label="Name"
                            {...bind("name")} 
                            onValueChange={handleEditName}
                            errors={state?.errors?.name}
                        />
                        <TextField 
                            label="Slug"
                            {...bind("slug")} 
                            onValueChange={handleEditSlug}
                            errors={state?.errors?.slug}
                        />
                        <CategoryField
                            label="Category" 
                            {...bind("categoryId")}
                            categories={categories}
                            className="w-full"
                            errors={state?.errors?.categoryId}
                            selectFirst
                        />
                        <TextareaField
                            label="Description"
                            {...bind("description")}
                        />
                        <div className="flex items-center gap-2">
                            <Switch
                                id="active"
                                name="active"
                                defaultChecked
                            />
                            <Label htmlFor="active">
                                Visible in the shop
                            </Label>
                        </div>
                    </FieldGroup>
                </Section>
                <Separator/>
                <Section title="Photos">
                    <FileGallery input={fileInput}/>
                </Section>
                <Separator/>
                <Section title="Pricing and variants">
                    <VariantsEditor
                        slug={values.slug || generateSlug(values.name)}
                        optionDefs={optionDefs.items}
                        onOptionsChange={handleOptionsChange}
                        variants={variants.items}
                        onVariantChange={variants.update}
                        errors={state?.errors}
                    />
                </Section>
                <input type="hidden" name="id" value={product?.id} hidden/>
                <FormSubmitButton pending={pending}>
                    {product ? "Update product" : "Add product"}
                </FormSubmitButton>
            </Form>
        </div>
    );
}