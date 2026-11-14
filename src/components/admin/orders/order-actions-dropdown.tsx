import ActionsMenu from "@/components/kit/actions-menu";
import { Order } from "@/db/schema/orders";
import { Row } from "@tanstack/react-table";
import { Ellipsis } from "lucide-react";

interface Props {
    row: Row<Order>;
}

export default function OrderActionsDropdown({row}: Props) {
    const order = row.original;

    return(
        <ActionsMenu entries={[
            {
                label: "More datails",
                href: `/admin/orders/${order.id}`,
                icon: Ellipsis
            }
        ]}/>
    );
}