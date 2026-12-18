# Submission checklist

## MUST HAVEs (PDF)

### Product listing
- [x] ≥12 products with image, brand, name, price, MRP strike, discount %
- [x] Sort: price asc/desc + highest discount
- [x] ≥1 filter (category + max price)
- [x] Add to bag with variant selection
- [x] Header bag count
- [x] Loading + empty states
- [x] Search (nice-to-have, implemented)
- [x] INR formatting
- [x] Footer: Made with ❤️ by Divyansh Agrawal
- [x] Quickeee brand UI

### Bag
- [x] Image, name, variant, price, stepper, remove, variant edit
- [x] MRP / product discount / coupon / delivery / payable
- [x] Free delivery ≥ ₹999 else ₹49 + “Add ₹X more…”
- [x] Coupon link + remove
- [x] Empty state + continue shopping
- [x] LocalStorage persistence

### Coupons
- [x] ≥5 coupons with required fields
- [x] Available / Unavailable + reasons
- [x] Flat + percentage with caps
- [x] One at a time; apply returns to bag
- [x] Manual entry + validation

### Checkout
- [x] Address select + add (mocked, validated)
- [x] Order summary (desktop side / mobile sticky)
- [x] UPI apps + UPI ID validation
- [x] Card grouping, MM/YY, CVV, brand detect
- [x] Net banking popular + full list
- [x] COD under ₹5,000 with disabled reason
- [x] Pay amount, disabled until valid, processing, double-tap blocked
- [x] No real gateway / no sensitive persistence

### Success
- [x] Animation + order ID, amount, method, date/time
- [x] Items + estimated delivery
- [x] Continue shopping clears bag/coupon, keeps order

### Cross-cutting
- [x] Totals in sync
- [x] Responsive 360–1440
- [x] Basic a11y
- [x] Sensible structure

## Deliverables
- [x] Source code (`frontend/`)
- [x] README with setup + stack
- [x] design-decisions.md
- [x] demo-script.md
- [x] Screenshots desktop + mobile (`submission/screenshots/`)
- [x] Live URL: https://quickeee-assignment-phi.vercel.app
- [ ] GitHub repo set to **Public** (you must flip visibility)
- [ ] Demo video uploaded + link pasted into reply (`demo-flow.webm` or Loom)

## Verified
- [x] Live app loads (14 products, full flow)
- [x] Vercel Deployment Protection (SSO) disabled for public access
- [x] `npm run build` / `npm run test` (18 passed locally earlier)
