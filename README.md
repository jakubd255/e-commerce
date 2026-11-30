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
- Order status workflow with stock handling (stock is reserved at checkout and restored on cancellation or return)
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
- Order status changes, tracking numbers and manual refunds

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