import { Skeleton } from "@/components/ui/skeleton";

export default function ShopPageLoading() {
    return (
        <div className="flex w-full flex-col gap-10">
            <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex flex-col gap-3">
                    <Skeleton className="h-10 w-36"/>
                    <Skeleton className="h-4 w-46"/>
                </div>
                <Skeleton className="h-10 w-48"/>
            </div>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5">
                {Array.from({length: 6}).map((_, index) => (
                    <Skeleton className="h-125 w-full rounded-xl" key={index}/>
                ))}
            </div>
            <Skeleton className="size-9 w-65 h-9 rounded-md mx-auto"/>
        </div>
    );
}