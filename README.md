<div align="center">

# Quickeee Shopping Experience

### Fashion delivered fast — a 5-screen checkout flow built for the Quickeee Engineering Assignment.

A client-side shopping app that takes you from **browse → bag → coupons → checkout → success**, with money math that stays in sync, mock payments that feel real, and UI styled after [quickeee.com](https://quickeee.com/).

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwindcss&logoColor=white)
![Zustand](https://img.shields.io/badge/state-Zustand-FF6B00)
![Tests](https://img.shields.io/badge/tests-18%20passing-23866a)

<img src="submission/screenshots/01-product-listing-desktop.png" alt="Quickeee product listing — Fashion. Now." width="900" />

**Live:** [quickeee-assignment-phi.vercel.app](https://quickeee-assignment-phi.vercel.app)  
**Repo:** [Divyansh8843/Quickeee-Engineering-Assignment](https://github.com/Divyansh8843/Quickeee-Engineering-Assignment)

</div>

---

## The brief

Build a shopping experience that covers five screens, with consistent pricing, real validation UX, and a Quickeee-native look:

| # | Screen | What it must do |
|---|---|---|
| 1 | **Product listing** | Catalogue, sort, filter, search, variants, live bag count |
| 2 | **Shopping bag** | Edit qty/variant, full INR breakdown, free delivery rule |
| 3 | **Coupons** | Flat + %, available/unavailable reasons, one at a time |
| 4 | **Checkout** | Address, UPI / Card / Net Banking / COD, pay when valid |
| 5 | **Success** | Order ID, amount, method, ETA; continue shopping clears bag |

Payments are **fully mocked** — no real gateway, no card storage.

---

## What’s built

1. **Listing** — 14 fashion SKUs across Women / Men / Beauty / Ethnic / Footwear / Accessories. Sort by price or discount, category + max-price filters, search, variant add-to-bag, loading and empty states.
2. **Bag** — MRP → product discount → coupon → delivery (free ≥ ₹999, else ₹49) → payable. “Add ₹X more for free delivery.” Cart persists across refresh via LocalStorage.
3. **Coupons** — 5+ offers with caps; unavailable ones show why; manual code entry; applying returns you to the bag.
4. **Checkout** — Addresses (select / add), order summary, UPI format checks, card grouping + brand detect, net banking list, COD only when payable **&lt; ₹5,000**. Pay stays disabled until the form is valid; double-tap is blocked.
5. **Success** — Animation, order ID, amount, method, datetime, items, ETA. Continue shopping clears bag + coupon and keeps the order.

> Footer on every screen: **Made with ❤️ by Divyansh Agrawal**

---

## Quick start

```bash
git clone https://github.com/Divyansh8843/Quickeee-Engineering-Assignment.git
cd "Quickeee Engineering Assignment/frontend"
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

```bash
npm run build    # production build → dist/
npm run test     # 18 offline Vitest tests
```

No API keys. Everything runs on mock JSON + client state.

---

## Stack

| Layer | Choice |
|---|---|
| UI | React 19, TypeScript, Vite, Tailwind CSS 3.4 |
| Routing | React Router |
| State | Zustand (+ LocalStorage for cart / coupon / orders) |
| Forms | React Hook Form + Zod |
| Motion / toasts | Motion, Sonner |
| Tests | Vitest (price calculator, coupons, payment rules) |

---

## How the money stays correct

One shared `priceCalculator` feeds bag, coupons, checkout, and success. That keeps MRP, product discount, coupon, delivery, and payable from drifting across screens.

```text
Listing ──add──► Bag ──coupon──► Coupons
                    │                │
                    ▼                │
               Checkout ◄────────────┘
                    │
                    ▼
                 Success
```

COD eligibility uses **final amount payable** (after discounts + delivery), not the pre-discount total.

---

## Screenshots

Desktop + mobile captures for all five screens live in [`submission/screenshots/`](submission/screenshots/).

| Screen | Desktop | Mobile |
|---|---|---|
| Product listing | [`01-…-desktop.png`](submission/screenshots/01-product-listing-desktop.png) | [`01-…-mobile.png`](submission/screenshots/01-product-listing-mobile.png) |
| Shopping bag | [`02-…-desktop.png`](submission/screenshots/02-shopping-bag-desktop.png) | [`02-…-mobile.png`](submission/screenshots/02-shopping-bag-mobile.png) |
| Coupons | [`03-…-desktop.png`](submission/screenshots/03-coupons-desktop.png) | [`03-…-mobile.png`](submission/screenshots/03-coupons-mobile.png) |
| Checkout | [`04-…-desktop.png`](submission/screenshots/04-checkout-desktop.png) | [`04-…-mobile.png`](submission/screenshots/04-checkout-mobile.png) |
| Payment success | [`05-…-desktop.png`](submission/screenshots/05-payment-success-desktop.png) | [`05-…-mobile.png`](submission/screenshots/05-payment-success-mobile.png) |

Demo recording: [`submission/demo-flow.webm`](submission/demo-flow.webm) · script: [`submission/demo-script.md`](submission/demo-script.md)

---

## Project layout

```text
frontend/                 React app (Vite)
  src/
    pages/                Listing, Bag, Coupons, Checkout, Success
    components/           UI by feature (bag, checkout, coupons, products…)
    store/                Zustand: cart, coupon, checkout, order
    services/             Mock products, coupons, payment
    utils/                priceCalculator, validators, formatCurrency
    data/                 products.json, coupons.json, addresses, banks
  scripts/                screenshot + demo capture helpers
submission/
  design-decisions.md     Design direction, trade-offs, next steps
  screenshots/            Desktop + mobile for all 5 screens
  demo-flow.webm          Screen recording
  SUBMISSION-REPLY.md     Copy-paste hiring-thread reply
```

Thought process write-up: [`submission/design-decisions.md`](submission/design-decisions.md)

---

## Deploy (Vercel)

1. Import the repo on [vercel.com](https://vercel.com).
2. Set **Root Directory** to `frontend`.
3. Build command `npm run build`, output `dist` (already set in [`frontend/vercel.json`](frontend/vercel.json)).
4. Deploy — no environment variables required.

Local production check: `cd frontend && npm run build && npm run preview`.

---

## Design notes (short)

- Brand first: Quickeee yellow `#FDE800` on black/white, Inter + Poppins, delivery-in-minutes cues.
- Structure over novelty: pages → components → stores → services → validators.
- Vitest covers the rules that fail reviews: calculator, coupon eligibility, payment validation.

More detail in [`submission/design-decisions.md`](submission/design-decisions.md).

---

<div align="center">
<br/>
Built by <b>Divyansh Agrawal</b> for the Quickeee Software Development Intern Engineering Assignment.
</div>
