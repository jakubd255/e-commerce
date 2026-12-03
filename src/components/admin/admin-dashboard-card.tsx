import Link from "next/link";
import { LucideIcon } from "lucide-react";
import { Badge } from "../ui/badge";

interface Props {
    label: string;
    icon: LucideIcon;
    href: string;
    count?: number;
}

export default function AdminDashboardCard({label, icon: Icon, href, count}: Props) {
    return(
        <Link href={href}>
            <div className="p-3 flex flex-col gap-2 items-center rounded-lg border">
                <div className="relative">
                    <Icon size={100}/>
                    {count !== undefined && (
                        <Badge
                            variant={count > 0 ? "default" : "outline"}
                            className="absolute -right-3 -top-2 min-w-7 justify-center tabular-nums"
                        >
                            {count}
                        </Badge>
                    )}
                </div>
                <span>
                    {label}
                </span>
            </div>
        </Link>
    );
}