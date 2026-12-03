import AdminDashboardCard from "@/components/admin/admin-dashboard-card";
import { countOrdersByStatus } from "@/db/queries/orders";
import { requireAuth } from "@/lib/auth/session";
import { ordersUrl } from "@/lib/shop/orders/link";
import { OrderStatus } from "@/lib/shop/orders/status";
import { Clock, LucideIcon, PackageCheck, Truck } from "lucide-react";

const ORDER_SHORTCUTS: {label: string; statuses: OrderStatus[]; icon: LucideIcon}[] = [
    {
        label: "Awaiting payment", 
        statuses: ["PENDING_PAYMENT"], 
        icon: Clock
    },
    {
        label: "To ship", 
        statuses: ["PAID", "PLACED"], 
        icon: PackageCheck
    },
    {
        label: "In transit", 
        statuses: ["SHIPPED"], 
        icon: Truck
    }
];

export default async function AdminPage() {
    await requireAuth("admin:access");

    const counts = await countOrdersByStatus();
    
    return(
        <div className="flex flex-col gap-6 w-full">
            <h1 className="text-4xl font-bold">
                Admin dashboard
            </h1>
            <div className="flex flex-wrap gap-x-5 gap-y-2 h-min">
                {ORDER_SHORTCUTS.map(({label, statuses, icon}) => (
                    <AdminDashboardCard
                        key={label}
                        href={ordersUrl(statuses)}
                        label={label}
                        icon={icon}
                        count={statuses.reduce((sum, s) => sum + (counts[s] ?? 0), 0)}
                    />
                ))}
            </div>
        </div>
    );
}