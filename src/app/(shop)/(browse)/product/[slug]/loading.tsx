import { Skeleton } from "@/components/ui/skeleton";

export default function ProductPageLoading() {
    return(
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 items-stretch lg:flex-row lg:gap-12 lg:items-start">
            <div className="w-full lg:w-1/2 lg:max-w-xl lg:shrink-0">
                <div className="w-full max-w-sm space-y-4 sm:max-w-md lg:mx-0 lg:max-w-none">
                    <Skeleton className="aspect-square w-full rounded-lg"/>
                    <div className="flex gap-3 overflow-hidden">
                        {Array.from({length: 3}).map((_, index) => (
                            <Skeleton key={index} className="h-16 w-16 shrink-0 rounded-md sm:h-20 sm:w-20"/>
                        ))}
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-3 min-w-0 lg:flex-1">
                <Skeleton className="h-10 max-w-120 w-full" />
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