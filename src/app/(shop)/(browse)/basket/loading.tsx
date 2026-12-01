import { Skeleton } from "@/components/ui/skeleton";

export default function BasketPageLoading() {
    return(
        <div className="flex w-full flex-col gap-3">
            <Skeleton className="h-9 w-32 sm:h-10 sm:w-40"/>
            <div className="flex w-full flex-col gap-3">
                <div className="w-full overflow-x-auto rounded-md border hidden md:block">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b">
                                <th className="px-2 align-middle h-10"/>
                                <th className="px-2 text-left align-middle h-10">
                                    <Skeleton className="h-4 w-20" />
                                </th>
                                <th className="px-2 text-left align-middle h-10">
                                    <Skeleton className="h-4 w-14"/>
                                </th>
                                <th className="px-2 text-left align-middle h-10">
                                    <Skeleton className="h-4 w-20"/>
                                </th>
                                <th className="px-2 text-left align-middle h-10">
                                    <Skeleton className="h-4 w-16"/>
                                </th>
                                <th className="px-2 align-middle h-10"/>
                            </tr>
                        </thead>
                        <tbody>
                            {Array.from({length: 3}).map((_, index) => (
                                <tr key={index} className="border-b">
                                    <td className="p-2">
                                        <Skeleton className="size-12 rounded"/>
                                    </td>
                                    <td className="p-2">
                                        <Skeleton className="h-4 w-50"/>
                                    </td>
                                    <td className="p-2">
                                        <Skeleton className="h-4 w-16"/>
                                    </td>
                                    <td className="p-2">
                                        <Skeleton className="h-9 w-28.5 rounded-md"/>
                                    </td>
                                    <td className="p-2">
                                        <Skeleton className="h-4 w-20"/>
                                    </td>
                                    <td className="p-2">
                                        <Skeleton className="size-8 rounded-md"/>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="flex flex-col gap-3 md:hidden">
                    {Array.from({length: 3}).map((_, index) => (
                        <div key={index} className="flex gap-3 rounded-md border p-3">
                            <Skeleton className="size-20 shrink-0 rounded"/>
                            <div className="flex min-w-0 flex-1 flex-col gap-2">
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                                        <Skeleton className="h-4 w-2/3"/>
                                    </div>
                                    <Skeleton className="size-8 shrink-0 rounded-md"/>
                                </div>
                                <Skeleton className="h-4 w-16"/>
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <Skeleton className="h-9 w-28.5 rounded-md"/>
                                    <Skeleton className="h-5 w-16"/>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex w-full flex-col gap-3 items-end">
                    <Skeleton className="w-35 h-6"/>
                    <Skeleton className="w-52.5 h-5"/>
                    <Skeleton className="h-9 w-full sm:w-24"/>
                </div>
            </div>
        </div>
    );
}