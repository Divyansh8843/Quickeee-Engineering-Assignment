# Quickeee Shopping Experience

Frontend e-commerce flow built for the **Quickeee Software Development Intern Engineering Assignment**, styled to match [quickeee.com](https://quickeee.com/) — *Fashion delivered fast*.

**Live deployment:** https://quickeee-assignment-phi.vercel.app

---

## Brand UI (from quickeee.com)

- Logo + wordmark from Quickeee
- Accent yellow `#FDE800` on black / white surfaces
- Inter + Poppins typography
- Navbar: delivery chip, logo, wishlist/bag, SALE · Women · Men · Beauty, search
- Full-bleed hero: “Fashion. Now.” + lifestyle tiles
- Footer: Shop / Help / Account + Visa · Mastercard · RuPay · UPI
- Footer credit: **Made with ❤️ by Divyansh Agrawal**

---

## Screenshots

See `../submission/screenshots/` for all five screens.

---

## Features

- Product listing (14 fashion SKUs), sort/filter/search, variants, live bag badge
- Shopping bag with price breakdown + free delivery ≥ ₹999
- Coupons (flat + % with caps), available/unavailable reasons
- Checkout: address, UPI / Card / Net Banking / COD (&lt; ₹5,000 payable)
- Payment success with order IDs, ETA, print receipt, continue shopping

---

## Stack

React 19 · TypeScript · Vite · Tailwind 3.4 · Zustand · React Router · RHF + Zod · Motion · Lucide · Sonner · Vitest

## Run locally

```bash
cd frontend
npm install
npm run dev
```

```bash
npm run build
npm run test
npm run screenshots   # needs dev server on :5173
```

## Deploy (Vercel)

Import repo → root `frontend` → build `npm run build` → output `dist`.  
`vercel.json` handles SPA rewrites.

## COD rule

COD eligibility uses **final amount payable** (after discounts + delivery). Available when payable **&lt; ₹5,000**.
