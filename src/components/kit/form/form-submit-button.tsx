"use client";

import { MouseEventHandler, Ref } from "react";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FormSubmitButtonProps {
    children: React.ReactNode;
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link" | null | undefined;
    disabled?: boolean | undefined;
    pending?: boolean;
    form?: string | undefined;
    className?: string | undefined;
    ref?: Ref<HTMLButtonElement> | undefined;
    onClick?: MouseEventHandler<HTMLButtonElement> | undefined;
}

export default function FormSubmitButton({children, variant, disabled, pending, form, className, ref, onClick}: FormSubmitButtonProps) {
    const isDisabled = disabled || pending;

    return(
        <Button type="submit" variant={variant} disabled={isDisabled} form={form} className={className} ref={ref} onClick={onClick}>
            {(pending && !["link"].includes(variant!)) ? 
                (<LoaderCircle className="animate-spin"/>) 
            : children}
        </Button>
    );
}