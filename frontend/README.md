# NOVA MARKET — Quickeee Shopping Experience

A production-quality frontend e-commerce flow built for the **Quickeee Software Development Intern Engineering Assignment**.

Brand: **NOVA MARKET** — a premium Indian lifestyle store for apparel, home, accessories and wellness.

**Live deployment:** _Add your Vercel URL here after deploying_  
Example: `https://quickeee-shopping-experience.vercel.app`

---

## Screenshots

Place captures in `../submission/screenshots/` (see submission folder):

| Screen | File |
|--------|------|
| Product Listing | `01-product-listing.png` |
| Shopping Bag | `02-shopping-bag.png` |
| Coupons | `03-coupons.png` |
| Checkout | `04-checkout.png` |
| Payment Success | `05-payment-success.png` |

---

## Features

- **Product listing** — 14 products, search, category + price filters, sort (price / discount), variant picker, live bag badge, loading & empty states, toasts
- **Shopping bag** — quantity controls, variant edit, remove, persisted cart, coupon chip, full price breakdown, free-delivery progress
- **Coupons** — 5+ coupons (flat + percentage with caps), available/unavailable split with reasons, manual code entry, single active coupon
- **Checkout** — saved/add addresses, sticky mobile summary + desktop side panel, UPI / Card / Net Banking / COD, validation, mock pay with processing lock
- **Payment success** — order + transaction IDs, items, ETA, print receipt, continue shopping clears bag/coupon without duplicating orders

---

## Technology stack

| Layer | Choice |
|-------|--------|
| UI | React 19 + TypeScript + Vite |
| Styling | Tailwind CSS 3.4 + custom tokens |
| State | Zustand + persist (LocalStorage) |
| Routing | React Router DOM |
| Forms | React Hook Form + Zod |
| Motion / icons / toasts | Motion, Lucide React, Sonner |
| Tests | Vitest |
| Deploy | Vercel-ready (`vercel.json` SPA rewrites) |

No backend. Payments are fully mocked.

---

## Architecture

```
src/
  app/           # App shell, router, providers
  components/    # UI by domain (products, bag, coupons, checkout, success)
  pages/         # Five screens
  store/         # cart, coupon, checkout, order (Zustand)
  data/          # JSON mock datasets
  services/      # product, coupon, mockPayment
  utils/         # price, coupon, payment, currency, order IDs
  types/         # shared TypeScript types
  hooks/         # useProducts, usePriceSummary
  styles/        # design tokens via Tailwind + globals
```

**Principles:** UI stays thin; pricing/coupons/payment validation live in `utils/` and are reused everywhere.

---

## Installation

```bash
cd frontend
npm install
```

## Local development

```bash
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build      # typecheck + production build
npm run preview    # serve dist/
npm run test       # unit tests
npm run lint       # ESLint
```

---

## Mock payment

`mockPaymentService.processMockPayment`:

1. Validates payment details + non-empty cart + address  
2. Blocks concurrent / duplicate processing  
3. Waits ~1.8s (simulated gateway)  
4. Returns order + transaction IDs  
5. Caller stores the order and navigates to `/success/:orderId`

**Never** calls a real gateway. Card number / CVV are not persisted.

Demo tips:

- UPI apps (GPay / PhonePe / Paytm) need no ID  
- UPI ID: any valid `name@bank` — `fail@upi` simulates failure  
- Card: Visa `4111 1111 1111 1111`, any future MM/YY, any 3-digit CVV  
- COD only when **final amount payable** is under ₹5,000

---

## Business logic

### Price breakdown (`priceCalculator`)

1. Total MRP  
2. Product discount (MRP − selling price)  
3. Coupon discount (on selling-price subtotal; never exceeds subtotal)  
4. Delivery: **₹49** under ₹999 subtotal, **free** at/above ₹999  
5. Amount payable  

Empty cart → ₹0 payable, no delivery fee.

### Coupons (`couponValidator`)

Validated against the central JSON dataset — never trusted from typed text alone. Checks expiry, minimum order, max cap for %. Only one coupon at a time; cart changes re-validate and may auto-remove.

### COD rule (documented)

Eligibility uses the **final amount payable** (after product + coupon discounts, including delivery). COD is available when payable **&lt; ₹5,000**.

---

## Design decisions

- Editorial cream / charcoal / coral palette with Fraunces + DM Sans  
- Spacious product grid; soft borders instead of heavy card chrome  
- Motion reserved for listing entrance, modals, and success check  
- Footer on every screen: **Made with ❤️ by Divyansh Agrawal**

See `../submission/design-decisions.md` for the full write-up.

---

## Trade-offs

- Images load from Unsplash (with fallback) — offline demos may show fallbacks  
- No wishlist / real auth / inventory reservation (out of scope)  
- Bundle is larger than ideal; code-splitting is a follow-up  

---

## Future improvements

- Route-level code splitting and image CDN  
- Skeleton shimmer polish and undo-on-remove  
- Playwright E2E for the full journey  
- Mock failure UI path beyond `fail@upi`  

---

## Deploy to Vercel

1. Push this `frontend` folder (or monorepo with root = `frontend`) to GitHub as `quickeee-shopping-experience`  
2. Import the repo in [Vercel](https://vercel.com)  
3. Framework preset: Vite — build `npm run build`, output `dist`  
4. Deploy and paste the URL into this README  

`vercel.json` already rewrites all routes to `index.html` for client-side routing.
