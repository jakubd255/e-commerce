import { Skeleton } from "@/components/ui/skeleton";

function FieldSkeleton({labelWidth = "w-16", className}: {labelWidth?: string; className?: string}) {
    return(
        <div className={`flex flex-col gap-1.5 ${className ?? ""}`}>
            <Skeleton className={`h-4 ${labelWidth}`}/>
            <Skeleton className="h-9 w-full rounded-md"/>
        </div>
    );
}

function SectionTitleSkeleton({width}: {width: string}) {
    return <Skeleton className={`h-7 ${width}`}/>;
}

function RadioOptionSkeleton({withExtra}: {withExtra?: boolean}) {
    return(
        <div className="flex items-center gap-3 rounded-md border p-3">
            <Skeleton className="size-4 shrink-0 rounded-full"/>
            <Skeleton className="h-5 w-32 flex-1 max-w-40"/>
            {withExtra && <Skeleton className="h-4 w-12"/>}
        </div>
    );
}

function SummaryRowSkeleton({labelWidth, valueWidth}: {labelWidth: string; valueWidth: string}) {
    return(
        <div className="flex justify-between gap-6">
            <Skeleton className={`h-5 ${labelWidth}`}/>
            <Skeleton className={`h-5 ${valueWidth}`}/>
        </div>
    );
}

export default function CheckoutPageLoading() {
    return(
        <div className="flex flex-col gap-6 w-full">
            <Skeleton className="h-9 w-40 sm:h-10 sm:w-48"/>
            <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
                <div className="order-2 flex min-w-0 flex-1 lg:order-1">
                    <div className="flex w-full flex-col gap-6">
                        <div className="flex flex-col gap-3">
                            <SectionTitleSkeleton width="w-24"/>
                            <FieldSkeleton labelWidth="w-14"/>
                        </div>
                        <div className="flex flex-col gap-3">
                            <SectionTitleSkeleton width="w-32"/>
                            <div className="flex flex-col gap-3">
                                <div className="flex items-center gap-4">
                                    <Skeleton className="h-4 w-16"/>
                                    <Skeleton className="h-4 w-28"/>
                                    <Skeleton className="h-4 w-20"/>
                                </div>
                                <FieldSkeleton labelWidth="w-28"/>
                                <div className="grid grid-cols-2 gap-3">
                                    <FieldSkeleton labelWidth="w-20"/>
                                    <FieldSkeleton labelWidth="w-20"/>
                                </div>
                                <FieldSkeleton labelWidth="w-14"/>
                                <FieldSkeleton labelWidth="w-40"/>
                                <FieldSkeleton labelWidth="w-24"/>
                                <FieldSkeleton labelWidth="w-16"/>
                                <div className="grid grid-cols-2 gap-3">
                                    <FieldSkeleton labelWidth="w-20"/>
                                    <FieldSkeleton labelWidth="w-12"/>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Skeleton className="size-4 rounded-sm"/>
                                <Skeleton className="h-4 w-44"/>
                            </div>
                            <div className="flex flex-col gap-1.5">
                                <Skeleton className="h-4 w-20"/>
                                <Skeleton className="h-16 w-full rounded-md"/>
                            </div>
                        </div>
                        <div className="flex flex-col gap-3">
                            <SectionTitleSkeleton width="w-24"/>
                            <div className="flex flex-col gap-2">
                                {Array.from({length: 3}).map((_, index) => (
                                    <RadioOptionSkeleton key={index} withExtra/>
                                ))}
                            </div>
                        </div>
                        <div className="flex flex-col gap-3">
                            <SectionTitleSkeleton width="w-24"/>
                            <div className="flex flex-col gap-2">
                                {Array.from({length: 4}).map((_, index) => (
                                    <RadioOptionSkeleton key={index}/>
                                ))}
                            </div>
                        </div>
                        <Skeleton className="h-9 w-full rounded-md"/>
                    </div>
                </div>
                <div className="order-1 flex min-w-0 flex-1 flex-col gap-6 lg:order-2">
                    <div className="flex max-h-64 w-full flex-col gap-3 overflow-y-auto lg:max-h-none">
                        {Array.from({length: 2}).map((_, index) => (
                            <div key={index} className="flex items-center justify-between gap-3">
                                <div className="flex min-w-0 flex-1 items-center gap-3">
                                    <Skeleton className="size-16 shrink-0 rounded"/>
                                    <Skeleton className="h-5 w-full max-w-48"/>
                                </div>
                                <Skeleton className="h-5 w-24 shrink-0"/>
                            </div>
                        ))}
                    </div>
                    <div className="flex flex-col gap-3 border-t pt-6">
                        <SummaryRowSkeleton labelWidth="w-16" valueWidth="w-20"/>
                        <div className="flex justify-between gap-6">
                            <div className="flex flex-col gap-1">
                                <Skeleton className="h-5 w-16"/>
                                <Skeleton className="h-4 w-14"/>
                            </div>
                            <Skeleton className="h-5 w-16"/>
                        </div>
                        <div className="flex flex-col gap-2">
                            <Skeleton className="h-4 w-56 max-w-full"/>
                            <Skeleton className="h-2 w-full rounded-full"/>
                        </div>
                        <SummaryRowSkeleton labelWidth="w-16" valueWidth="w-24"/>
                        <div className="border-t pt-3">
                            <div className="flex justify-between gap-6">
                                <Skeleton className="h-7 w-16"/>
                                <Skeleton className="h-7 w-24"/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}