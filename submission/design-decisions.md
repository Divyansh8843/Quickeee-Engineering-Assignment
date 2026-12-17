# Design decisions — NOVA MARKET

## Visual direction

NOVA MARKET is framed as a premium Indian lifestyle label: warm cream surfaces, deep charcoal type, and a burnt-coral accent. Display type (Fraunces) carries the brand; DM Sans handles UI chrome. The first viewport of the listing leads with the brand name, one headline, and a short supporting line — then the catalogue — rather than a dashboard of widgets.

## Architecture

Screens are thin React pages. Domain components live under `components/{products|bag|coupons|checkout|success}`. Business rules sit in `utils/` and are consumed via hooks/stores so Bag, Coupons, Checkout and Success never drift in totals.

## State management

Zustand with `persist` stores:

- **Cart** — items survive refresh (`nova-market-cart`)
- **Coupon** — applied code only
- **Checkout** — addresses + selected address (never card/CVV)
- **Orders** — completed orders for success-page reload safety

Sensitive payment fields stay in ephemeral React state.

## Price calculation

One function: `calculatePriceSummary(items, coupon)`. Delivery threshold uses selling-price subtotal (before coupon). Coupon discounts apply to that subtotal and are capped so they never exceed it.

## Coupon rules

Codes are resolved against `coupons.json`. Validation covers expiry, minimum order, percentage caps, and single-active-coupon. After cart edits, `revalidate` drops invalid coupons automatically.

## Mock payment

`processMockPayment` simulates latency, enforces an in-memory processing lock + idempotency key, and returns synthetic order/transaction IDs. No network payment calls.

## COD threshold

Checked against **final amount payable** (post discounts + delivery). Available when payable **&lt; ₹5,000**.

## Responsiveness

Layouts target 360px–1440px: two-to-four column product grid, bag/checkout stack on small screens with sticky mobile pay bar, side summary on desktop.

## Accessibility

Semantic landmarks, labelled controls, visible focus rings, `aria-*` on dialogs/steppers/radios, and alert text for form errors.

## Trade-offs

- Unsplash remote images vs fully local assets (faster to ship; offline risk)
- No Playwright suite yet (Vitest covers core money/coupon/payment math)
- Larger JS bundle without route splitting (acceptable for assignment scope)

## With more time

Image optimisation, undo-remove, wishlist, and full E2E recording automation.
