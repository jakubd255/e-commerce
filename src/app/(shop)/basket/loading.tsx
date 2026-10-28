import { Skeleton } from "@/components/ui/skeleton";

export default function BasketPageLoading() {
    return(
        <div className="flex w-full flex-col items-center gap-3">
            <Skeleton className="h-10 w-40" />
            <div className="flex w-full max-w-165 flex-col gap-3">
                <div className="w-full overflow-x-auto rounded-md border">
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
                <div className="flex flex-col gap-3 items-end">
                    <Skeleton className="w-35 h-6"/>
                    <Skeleton className="w-52.5 h-5"/>
                    <Skeleton className="w-24 h-9"/>
                </div>
            </div>
        </div>
    );
}