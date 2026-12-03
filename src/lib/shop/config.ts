export const SHOP_CURRENCY = "PLN";
export const FREE_SHIPPING_FROM = 20000;

export const BANK_TRANSFER_DETAILS = {
    recipient: process.env.BANK_RECIPIENT ?? "Your Company Sp. z o.o.",
    iban: process.env.BANK_IBAN ?? "PL00 0000 0000 0000 0000 0000 0000",
    bankName: process.env.BANK_NAME ?? "Test Bank"
}