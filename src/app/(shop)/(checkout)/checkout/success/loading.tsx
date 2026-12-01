import { Skeleton } from "@/components/ui/skeleton";

export default function CheckoutSuccessPageLoading() {
    return(
        <div className="flex flex-col gap-3 w-84">
            <Skeleton className="h-10 w-56"/>
            <div className="flex flex-col gap-2">
                <Skeleton className="h-5 w-full max-w-md"/>
                <Skeleton className="h-5 w-2/3 max-w-xs"/>
            </div>
            <div>
                <Skeleton className="h-9 w-40 rounded-md"/>
            </div>
        </div>
    );
}