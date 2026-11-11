import { ProviderId } from "../types";
import { stripeProvider } from "./stripe";
import { PaymentProvider } from "./types";

const providers: Partial<Record<ProviderId, PaymentProvider>> = {
    stripe: stripeProvider
};

export const getProvider = (id: ProviderId) => {
    const provider = providers[id];
    if(!provider) throw new Error(`Payment provider not configured: ${id}`);
    return provider;
}