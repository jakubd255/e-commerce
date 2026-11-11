import { cn } from "@/lib/utils/cn";

interface Props {
    title: string; 
    className?: string;
    children: React.ReactNode;
}

export default function Section({title, className, children}: Props) {
    return(
        <section className={cn("flex flex-col gap-3", className)}>
            <h2 className="text-xl font-bold">
                {title}
            </h2>
            {children}
        </section>
    );
}