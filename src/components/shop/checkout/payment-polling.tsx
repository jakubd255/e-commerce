"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const INTERVAL_MS = 3000;
const MAX_ATTEMPTS = 6;

export default function PaymentPolling({orderId}: {orderId: string}) {
    const router = useRouter();
    const [attempts, setAttempts] = useState(0);

    useEffect(() => {
        if(attempts >= MAX_ATTEMPTS) return;

        const timer = setTimeout(() => {
            router.refresh();
            setAttempts(a => a + 1);
        }, INTERVAL_MS);

        return () => clearTimeout(timer);
    }, [attempts, router, orderId]);

    if(attempts >= MAX_ATTEMPTS) {
        return(
            <p>
                We are still waiting for the payment confirmation. You will get an email as soon as it arrives.
            </p>
        );
    }

    return(
        <p>
            Confirming your payment...
        </p>
    );
}