import { Skeleton } from "@/components/ui/skeleton";

export default function ProductPageLoading() {
    return(
        <div className="flex gap-20 items-start">
            <div className="flex w-full max-w-xl shrink-0 flex-col gap-3">
                <Skeleton className="aspect-square w-full rounded-lg" />
                <div className="flex gap-3">
                    {Array.from({length: 3}).map((_, index) => (
                        <Skeleton key={index} className="size-20 shrink-0 rounded-md"/>
                    ))}
                </div>
            </div>
            <div className="flex flex-col gap-3">
                <Skeleton className="h-10 w-120 max-w-full" />
                <Skeleton className="h-6 w-50"/>
                <Skeleton className="h-55 w-52.5"/>
                <div className="mt-1 flex w-min flex-col gap-3">
                    <Skeleton className="h-8 w-36"/>
                    <div className="flex max-w-xs flex-col gap-1.5">
                        <Skeleton className="h-4 w-16" />
                        <Skeleton className="h-10 w-64 max-w-full rounded-md" />
                    </div>
                    <div className="flex max-w-xs flex-col gap-1.5">
                        <Skeleton className="h-4 w-20" />
                        <Skeleton className="h-10 w-64 max-w-full rounded-md" />
                    </div>
                    <Skeleton className="h-5 w-28" />
                    <div className="flex items-center gap-3">
                        <Skeleton className="h-10 w-28 rounded-md" />
                        <Skeleton className="h-10 w-36 rounded-md" />
                    </div>
                </div>
            </div>
        </div>
    );
}