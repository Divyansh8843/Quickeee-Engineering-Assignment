# Copy-paste reply to Team Quickeee

Reply in the same thread as their assignment email (deadline: 18 Dec, 10:00 AM IST).

---

Hi Team Quickeee,

Thanks for the assignment — submitting my 5-screen shopping flow for the Software Development Intern role.

## Links
- **Live app:** https://quickeee-assignment-phi.vercel.app
- **GitHub (public):** https://github.com/Divyansh8843/Quickeee-Engineering-Assignment
- **Demo video (1–2 min):** {{VIDEO_LINK}}

## Screenshots
Attached (all 5 screens · desktop + mobile). Also in the repo under `submission/screenshots/`.

## Thought process
Short write-up of design direction, decisions, and trade-offs: `submission/design-decisions.md` in the repo (also attached if needed).

## What’s built
Quickeee-styled fashion store (inspired by quickeee.com) covering:

1. Product listing — 14 products, sort (price / discount), category + price filters, search, variant add-to-bag, live bag count, loading/empty states  
2. Bag — qty/variant edit, INR breakdown, free delivery ≥ ₹999 (else ₹49), coupon apply/remove, empty state  
3. Coupons — 5+ offers (flat + %), available/unavailable with reasons, manual code validation, one at a time  
4. Checkout — addresses, UPI / Card / Net Banking / COD (&lt; ₹5,000 payable), Pay disabled until valid, processing state  
5. Success — animation, order ID, amount, method, datetime, items, ETA; continue shopping clears bag  

Payments are fully mocked (no real gateway / no card storage). Cart persists across refresh. Responsive ~360px–1440px. Footer on every screen: Made with ❤️ by Divyansh Agrawal.

**Stack:** React 19 · TypeScript · Vite · Tailwind 3.4 · Zustand · React Router · RHF + Zod · Motion · Vitest

Happy to walk through any part of the code in the review call.

Cheers,  
Divyansh Agrawal

---

## Before you hit send
1. Make the GitHub repo **Public** (Settings → General → Danger Zone → Change visibility).
2. Replace `{{VIDEO_LINK}}` with a Loom / Drive / unlisted YouTube link of `submission/demo-flow.webm` (or your own 1–2 min recording).
3. Attach desktop + mobile screenshots from `submission/screenshots/` (or zip the folder).
4. Optionally attach `submission/design-decisions.md` as a PDF/DOC if you prefer not to rely only on the repo.
