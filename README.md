# Cue Shop Starter (Static Site)

This is a simple, low-cost starter website for selling pool and snooker cues.

## What you get
- A fast, mobile-friendly product catalogue
- Search + category filter + sorting
- "Buy now" buttons that link to hosted checkout pages (e.g., Stripe Payment Links)

## Costs (important reality check)
- **Website hosting:** can be £0/month (GitHub Pages, Cloudflare Pages, Netlify free tier)
- **Custom domain (optional):** typically paid annually to a registrar
- **Payment processing:** **always** has per-transaction fees (card networks + payment provider)

## Set up products
Edit `products.json`:
- `name`, `description`, `price_gbp`, `category`
- `image`: replace with your own image (JPG/PNG/WebP) placed in `/assets`
- `payment_link`: replace with your real hosted checkout link

## Recommended payments: Stripe Payment Links (no monthly fee)
1. Create a Stripe account
2. Create a Product + Price for each item
3. Create a Payment Link for each product
4. Paste each link into `products.json` as `payment_link`

## Deploy for £0/month (easy path): GitHub Pages
1. Create a GitHub account
2. Create a new repository (public)
3. Upload these files
4. In repo settings → Pages → deploy from branch
5. Your site will be live on `*.github.io`

Docs: https://docs.github.com/en/pages

## Optional: custom domain
- Buy a domain from any registrar
- Point it to your host (GitHub Pages / Cloudflare Pages / Netlify)

## Next enhancements (if you want)
- Real cart + multi-item checkout (requires a small serverless function)
- Inventory status
- Reviews
- Shipping calculator
- SEO + analytics
