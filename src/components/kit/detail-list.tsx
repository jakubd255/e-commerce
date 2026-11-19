import { cn } from "@/lib/utils/cn";

interface ListProps {
    className?: string;
    children: React.ReactNode
}

export function DetailList({className, children}: ListProps) {
    return(
        <dl className={cn("flex flex-col gap-1 text-sm w-full sm:w-96", className)}>
            {children}
        </dl>
    );
}

interface RowProps {
    label: string;
    children: React.ReactNode;
    stacked?: boolean;
    bold?: boolean;
    valueClassName?: string;
}

export function DetailRow({label, children, stacked, bold, valueClassName}: RowProps) {
    return(
        <div className={cn("flex gap-x-4", stacked ? "flex-col" : "justify-between", bold && "font-bold")}>
            <dt className={cn("shrink-0", !bold && "text-muted-foreground")}>
                {label}
            </dt>
            <dd className={cn(!stacked && "min-w-0 text-right wrap-break-word", valueClassName)}>
                {children}
            </dd>
        </div>
    );
}