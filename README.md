# E-Commerce
Full-stack online store built with NextJS on top of an authentication starter. Features a category-based product catalog with variants, a guest and user cart, Stripe checkout (P24, BLIK, bank transfer), order management and an admin dashboard.

The demo catalog is a metal music shop: CDs, vinyl records, t-shirts and hoodies. It shows variants well, e.g. sizes and colors for apparel, formats for albums.

## Features

### Storefront
- Product browsing with sorting, based on a category tree
- Product images
- Multiple variants per product (e.g. size, color), each with its own SKU, price and stock
- Cart for both guests and logged-in users

### Checkout and orders
- Stripe payments with multiple methods:
  - Przelewy24 (P24)
  - BLIK
  - Traditional bank transfer
- Shipping method selection:
  - Courier
  - Cash on delivery
  - Parcel locker (mock provider with a static list of lockers)
- Order history for logged-in users
- Order status workflow with stock handling (stock is reserved at checkout and restored on cancellation, optionally on return)
- Automatic expiration of unpaid orders by Cron and Stripe webook

### Accounts
- Login and registration
- OAuth2 with GitHub and Google
- Email verification (verification code in console.log)
- Account management
- Address book with a default billing address and a default shipping address

### Admin dashboard
- Management of products, variants, categories and orders
- Product image management: upload multiple images per product, reorder them and remove them
- URL-state pagination, sorting and search params (deep linking)
- Order status changes and manual refunds

## Tech Stack
- NextJS
- TypeScipt
- Tailwind CSS
- Shadcn UI
- Drizzle ORM
- PostgreSQL
- Lucia Auth
- Arctic
- Stripe

## Photos

### Storefront
![Main page](photos/main.png)
*Product listing with sorting and pagination.*

![Category page](photos/category.png)
*Category view (Clothing / T-Shirts) with breadcrumb navigation.*

![Product CD page](photos/product-cd.png)
*Simple product with an image gallery and stock info.*

![Product TShirt page](photos/product-tshirt.png)
*Product with variants: size selection changes stock, price and SKU.*

### Basket
![Basket](photos/basket.png)
*Basket drawer with a quick summary, available from any page.*

![Basket page](photos/basket-page.png)
*Full basket page with quantity controls, item removal and subtotal.*

### Checkout
![Checkout page](photos/checkout.png)
*Checkout form with order summary, shipping cost and a free shipping progress bar.*

![Checkout page with selected PL](photos/checkout-pl.png)
*Poland: courier, courier with cash on delivery, or parcel locker with locker selection.*

![Checkout page with selected DE](photos/checkout-de.png)
*Germany: only courier is available, at a higher price and without cash on delivery. Countries with no shipping method are not supported. Payment methods do not depend on the country.*

### User's orders
![User's orders page](photos/users-orders.png)
*Order history for logged-in users with status, date, item count and total.*

![User's chosen order page](photos/users-order.png)
*Read-only order details: items with price and SKU from the time of purchase, addresses, delivery method and pickup point, and price summary.*

### Admin dashboard
![Admin dashboard page](photos/admin-dashboard.png)
*Dashboard with order shortcuts: awaiting payment, to ship and in transit.*

![Admin categories page](photos/admin-categories.png)
*Category table with search, sorting and pagination.*

![Admin add category](photos/admin-add-category.png)
*Adding a category with an optional parent.*

![Admin products page](photos/admin-products.png)
*Product table with category, price, number of variants, total stock and visibility.*

![Admin add product](photos/admin-add-product.png)
*New product form: photo upload (up to 10), options such as size and color, and a generated variant table with price, stock and SKU per variant.*

![Admin edit product](photos/admin-edit-product.png)
*Editing a product: reordering and removing photos, changing variants.*

![Admin adjust product stock](photos/admin-adjust-product.png)
*Quick stock adjustment per variant, showing the resulting stock.*

![Admin orders page](photos/admin-orders.png)
*Orders table with status filter, search, sorting and refund state.*

![Admin order page](photos/admin-order.png)
*Order details: status change, items, addresses, delivery, payment and refund summary.*

![Admin refund order](photos/admin-refund-order.png)
*Recording a manual refund. It only logs the refund and does not send any money.*