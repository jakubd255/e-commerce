import { ProviderId } from "../types";
import { manualProvider } from "./manual";
import { stripeProvider } from "./stripe";
import { PaymentProvider } from "./types";

const providers: Partial<Record<ProviderId, PaymentProvider>> = {
    stripe: stripeProvider,
    manual: manualProvider
};

export const getProvider = (id: ProviderId) => {
    const provider = providers[id];
    if(!provider) throw new Error(`Payment provider not configured: ${id}`);
    return provider;
}