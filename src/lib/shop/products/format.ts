const pln = new Intl.NumberFormat("pl-PL", {style: "currency", currency: "PLN"});
export const formatPrice = (grosze: number) => pln.format(grosze/100);

export const formatPriceFrom = (min: number | null, max: number | null) =>
    min === null || max === null ? "—"
    : min === max ? formatPrice(min)
    : `From ${formatPrice(min)}`;