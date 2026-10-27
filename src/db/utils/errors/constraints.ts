export const CONSTRAINTS = {
    usersEmail: "users_email_unique",

    categoriesPath: "categories_path_unique",
    categoriesParentFk: "categories_parent_id_fk",

    productsSlug: "products_slug_unique",
    productsCategoryFk: "products_category_id_fk",

    variantsSku: "variants_sku_unique",
    variantsProductOptions: "variants_product_options_uq",
    variantsPriceNonneg: "variants_price_nonneg",
    variantsStockNonneg: "variants_stock_nonneg",

    cartItemsVariantFk: "cart_items_variant_id_fk",
    cartItemsCartVariant: "cart_items_cart_variant_uq",
    cartItemsQuantityPositive: "cart_items_quantity_positive",
    cartItemsQuantityMax: "cart_items_quantity_max",
} as const;