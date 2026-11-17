import { PaymentProvider } from "./types";

export const manualProvider: PaymentProvider = {
    async createPayment({successUrl}) {
        return {redirectUrl: successUrl, externalId: null};
    }
}