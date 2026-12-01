import { Skeleton } from "@/components/ui/skeleton";

export default function MyOrdersPageLoading() {
    return(
        <div className="flex flex-col gap-3 items-center w-full">
            <div className="w-full">
                <Skeleton className="h-10 w-48"/>
            </div>
            <div className="flex flex-col gap-3 w-full">
                {Array.from({length: 3}).map((_, index) => (
                    <div key={index} className="flex flex-col gap-3 rounded-md border p-4">
                        <div className="flex items-center justify-between gap-2">
                            <Skeleton className="h-5 w-28"/>
                            <Skeleton className="h-5 w-24 rounded-full"/>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <Skeleton className="h-4 w-40"/>
                            <Skeleton className="h-4 w-16"/>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}