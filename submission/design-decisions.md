# Thought process — Quickeee shopping flow

## Design direction

I treated this as a **Quickeee-native fashion web experience**, not a generic e-commerce template. Visual language comes from [quickeee.com](https://quickeee.com/): black / white / accent yellow (`#FDE800`), Inter + Poppins, delivery-in-minutes messaging, try-at-home cues, and a mobile-first catalogue feel that still holds up at 1440px.

Brand signals on every screen: logo + “Fashion. Now.”, promo strip, SALE · Women · Men · Beauty, search, category strip, dark footer with payment marks, and **Made with ❤️ by Divyansh Agrawal**.

## Key decisions

1. **Shared money math** — One `priceCalculator` feeds bag, coupons, checkout, and success so MRP, product discount, coupon, delivery (free ≥ ₹999 else ₹49), and payable never drift.
2. **Zustand + LocalStorage** — Cart and coupon survive refresh; order store keeps success durable so reloading `/success/:id` does not recreate an order.
3. **Mock-only payments** — UPI / Card / Net Banking / COD with real validation UX (UPI format, card grouping + brand detect, COD only when payable &lt; ₹5,000) and zero real gateway / no card persistence.
4. **Fashion catalogue** — 14 SKUs across Women / Men / Beauty / Ethnic / Footwear / Accessories so sort, filters, and variants feel like a real Quickeee session.
5. **Structure over novelty** — Pages → components → stores → services → validators. Vitest covers calculator / coupon / payment rules because those are where assignment reviews fail.

## Trade-offs

| Chose | Instead of | Why |
| --- | --- | --- |
| Client-only JSON mock | Real API / Supabase | Brief says mock backend; keeps deploy + review simple |
| Brand-aligned UI | Totally wild experimental layout | Still distinct from purple AI dashboards; feels shippable for Quickeee |
| Unsplash stand-ins | Scraping live CDN assets | Legal / stable images for a public repo |
| Web responsive SPA | Separate native apps | One codebase covers 360–1440 and meets live-link requirement |
| Nice-to-haves selectively (search, savings highlight) | Full wishlist / slots / failure path polish | Deadline: must-haves first |

## What I’d improve with more time

- True skeleton loaders + image hover / swipe on cards  
- Undo-remove and move-to-wishlist on bag  
- Mock UPI failure path (`fail@upi`) with retry  
- Saved cards (masked) + last-used payment method  
- Stronger keyboard flows and deeper screen-reader pass  
- Playwright e2e covering listing → success as CI  
- Design tokens extracted into a tiny theme package  

## Stack

React 19 · TypeScript · Vite · Tailwind CSS 3.4 · Zustand · React Router · React Hook Form + Zod · Motion · Sonner · Vitest · Playwright (screenshots / demo)
