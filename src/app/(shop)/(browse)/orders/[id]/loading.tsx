import { Skeleton } from "@/components/ui/skeleton";

export default function OrderPageLoading() {
    return(
        <div className="flex flex-col gap-10 sm:w-md">
            <div className="flex items-center gap-3">
                <Skeleton className="h-8 w-40"/>
                <Skeleton className="h-5 w-16 rounded-full"/>
            </div>
            <div className="flex flex-col gap-3">
                <Skeleton className="h-7 w-20"/>
                <div className="flex items-center gap-3">
                    <Skeleton className="size-16 shrink-0 rounded"/>
                    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                        <Skeleton className="h-5 w-48 max-w-full"/>
                        <Skeleton className="h-4 w-56 max-w-full"/>
                    </div>
                    <Skeleton className="h-5 w-20 shrink-0"/>
                </div>
            </div>
            <div className="flex flex-col gap-3">
                <Skeleton className="h-7 w-24"/>
                <div className="grid gap-6 grid-cols-2">
                    {Array.from({length: 2}).map((_, index) => (
                        <div key={index} className="flex flex-col gap-1">
                            <Skeleton className="h-6 w-36 max-w-full"/>
                            <div className="flex flex-col gap-1">
                                <Skeleton className="h-4 w-28 max-w-full"/>
                                <Skeleton className="h-4 w-32 max-w-full"/>
                                <Skeleton className="h-4 w-28 max-w-full"/>
                                <Skeleton className="h-4 w-8"/>
                                <Skeleton className="h-4 w-28 max-w-full"/>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex flex-col gap-3">
                <Skeleton className="h-7 w-24"/>
                <div className="flex flex-col gap-1 w-full">
                    <div className="flex justify-between gap-x-4">
                        <Skeleton className="h-5 w-16"/>
                        <Skeleton className="h-5 w-24"/>
                    </div>
                    <div className="flex justify-between gap-x-4">
                        <Skeleton className="h-5 w-24"/>
                        <div className="flex flex-col items-end gap-1">
                            <Skeleton className="h-5 w-32"/>
                            <Skeleton className="h-5 w-28"/>
                            <Skeleton className="h-5 w-24"/>
                            <Skeleton className="h-5 w-10"/>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col gap-3">
                <Skeleton className="h-7 w-16"/>
                <div className="flex flex-col gap-1 w-full">
                    {Array.from({length: 3}).map((_, index) => (
                        <div key={index} className="flex justify-between gap-x-4">
                            <Skeleton className="h-5 w-20"/>
                            <Skeleton className="h-5 w-16"/>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}