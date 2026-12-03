const pln = new Intl.NumberFormat("pl-PL", {style: "currency", currency: "PLN"});
export const formatPrice = (grosze: number) => pln.format(grosze/100);

export const formatPriceFrom = (min: number | null, max: number | null) =>
    min === null || max === null ? "—"
    : min === max ? formatPrice(min)
    : `${formatPrice(min)} - ${formatPrice(max)}`;

export const toGrosze = (v?: string) =>
    v && /^\d{1,7}([.,]\d{1,2})?$/.test(v.trim())
        ? Math.round(parseFloat(v.trim().replace(",", ".")) * 100)
        : undefined;

export const formatOptions = (options: Record<string, string>) => {
    const opt = Object.values(options).join(" / ");
    if(!opt) return null;
    return " - "+opt;
}

export const formatMoney = (amount: number, currency: string) =>
    new Intl.NumberFormat("pl-PL", {style: "currency", currency}).format(amount / 100);