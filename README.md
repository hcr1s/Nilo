# Nilo — Windows Apps & Software Subscriptions

Nilo is a fictional digital software store for five Windows utilities. Each app has a free tier and an optional Premium subscription; Nilo Plus unlocks all five Premium plans. The site is in English and uses HUF prices for the Hungarian market.

## Run locally

Open `index.html` in a modern browser, or run `python -m http.server 8000` from the project directory and visit http://localhost:8000. No dependencies or build step.

## Store features

- Retail-style catalog, product previews, search, categories, price filters and sorting
- Free and Premium product plans, monthly and yearly billing (20% annual discount)
- Nilo Plus bundle, automatic price calculations
- Cart, simulated checkout, local account and subscription management
- Free app library, support, FAQ, demo privacy and terms
- Responsive layout and keyboard-accessible native dialogs

## Deployment

GitHub Pages: Settings → Pages → Deploy from a branch → main / (root), if supported by the repository's plan and visibility. Any static host also works.

## Demo limitations

No real Windows installers, server-side authentication, license management, payment processing, invoicing or message delivery. Demo state is stored in the browser. Do not enter real personal or payment information. A production launch requires actual products, backend services, payment integration and reviewed legal documents.

## Manual test checklist

1. Search and filter the catalog by category and price.
2. Sort products and switch between monthly and yearly catalog pricing.
3. Add a free app to your library and inspect My account.
4. Add monthly and yearly plans, check totals and remove an item.
5. Add Plus and verify that individual plans are removed from the cart.
6. Complete a demo order, check the account and turn off renewal.
7. Reload the page and verify local persistence.
8. Test the mobile navigation and reset demo data.
