import { cn } from "@/lib/utils/cn";

interface Props {
    children: React.ReactNode;
    className?: string;
}

export default function OptionNote({children, className}: Props) {
    return(
        <p className={cn("mt-3 rounded-md border bg-muted/50 p-4 text-sm", className)}>
            {children}
        </p>
    );
}