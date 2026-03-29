# Big Bags E-Commerce Website

A complete multi-page e-commerce frontend for **Big Bags (Burgas)** with:

- Premium landing page with layered parallax scroll effect
- Shop page with category filter and search
- Product detail page
- Working cart (add, remove, quantity update) persisted in `localStorage`
- Checkout form with validation and order confirmation flow
- About, Contact, and Google Maps Location pages

## Project Structure

- `index.html` - landing page
- `shop.html` - product catalog
- `product.html` - product details
- `cart.html` - cart management
- `checkout.html` - checkout form
- `order-success.html` - order confirmation
- `about.html`, `contact.html`, `location.html` - info pages
- `styles.css` - global design system and responsive styles
- `js/` - app logic modules

## Run Locally

Use any static server from the project root.

Example with Python:

```bash
python3 -m http.server 8080
```

Then open:

- `http://localhost:8080/index.html`

## Important Note About Checkout

Checkout is currently a **working frontend order flow** (form + order confirmation) using browser storage.

To make it production-ready with real online payments, you need a backend + payment provider (e.g. Stripe/PayPal):

1. Product/order database
2. Secure order API
3. Payment session/intent API
4. Webhook for payment confirmation
5. Admin order management

## What You Can Provide Next

To continue and make it fully live, send:

1. Preferred payment provider (Stripe, PayPal, cash on delivery only, etc.)
2. Shipping options and prices
3. Real business details (phone, email, exact address, VAT/company name)
4. Final product catalog (names, prices, descriptions, photos)
5. Hosting preference (Netlify, Vercel, cPanel, VPS)

After that, I can implement the production checkout/backend integration.
# Codex_BigBags
# Codex_BigBags
