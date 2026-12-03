interface Props {
    page: number;
    pageSize: number;
    total: number;
}

export default function ProductsCount({page, pageSize, total}: Props) {
    const from = total === 0 ? 0 : (page - 1) * pageSize + 1;
    const to = Math.min(page * pageSize, total);

    return(
        <p className="text-sm text-muted-foreground">
            {total === 0
                ? "No products found"
                : `Showing ${from}–${to} of ${total} ${total === 1 ? "product" : "products"}`}
        </p>
    );
}