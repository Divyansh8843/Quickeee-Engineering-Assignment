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
- [x] Quickeee brand UI (navbar, hero, footer aligned with quickeee.com)

### Bag
- [x] Image, name, variant, price, stepper, remove, variant edit
- [x] Distinct lines per variant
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
- [x] Refresh does not recreate order

### Cross-cutting
- [x] Totals in sync
- [x] Responsive intent 360–1440
- [x] Basic a11y
- [x] Sensible structure

## Deliverables
- [x] Source code (`frontend/`)
- [x] README with setup + stack
- [x] design-decisions.md
- [x] demo-script.md
- [x] Screenshots in `submission/screenshots/`
- [ ] Public GitHub repo `quickeee-shopping-experience`
- [ ] Live Vercel URL
- [ ] 1–2 min screen recording (use `demo-script.md`)

## Commands verified locally
- [x] `npm run build` — success
- [x] `npm run test` — 18 passed
- [x] `npm run screenshots` — 5 PNGs captured
