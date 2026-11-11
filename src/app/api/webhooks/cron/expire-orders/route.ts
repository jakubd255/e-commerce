import { getExpiredPendingOrderIds } from "@/db/queries/orders";
import { cancelOrder } from "@/lib/shop/orders/service";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
    if(req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
        return new Response("Unauthorized", {status: 401});
    }

    const ids = await getExpiredPendingOrderIds(100);

    let cancelled = 0;
    let failed = 0;

    for(const id of ids) {
        try {
            if(await cancelOrder(id, {expiredOnly: true}, "expired")) cancelled++;
        }
        catch(e) {
            failed++;
            console.error("Failed to cancel order", id, e);
        }
    }

    return Response.json({
        found: ids.length, 
        cancelled, 
        failed
    });
}