# Design decisions — Quickeee

## Visual direction

UI is aligned with [quickeee.com](https://quickeee.com/): fashion-first, mobile-native energy, black/white surfaces, and Quickeee’s signature accent yellow `#FDE800`. Typography uses Inter for UI and Poppins for display — matching the live site’s Inter/Poppins stack.

Brand signals on every screen:

- Official Quickeee logo
- Delivery-in-minutes messaging
- SALE / Women / Men / Beauty catalog tabs
- Footer columns (Shop, Help, Account) + Visa/Mastercard/RuPay/UPI
- Assignment footer: Made with ❤️ by Divyansh Agrawal

## Navbar

Sticky header with promo strip, location chip (yellow accent tile + “60 mins”), centered logo, wishlist/bag actions, category tabs, and a full-width “Search for Brands” field — the same hierarchy as quickeee.com.

## Hero

Full-bleed dark hero with brand-first “Quickeee” + “Fashion. Now.”, CTAs, and three lifestyle tiles (Active Energy / Bling Bar / Ethnic Essentials) echoing the site’s discovery carousels.

## Architecture / logic

Unchanged from the assignment architecture: Zustand stores, shared `priceCalculator` / `couponValidator` / `paymentValidator`, mock payment service. Catalogue products were switched to fashion categories (Women, Men, Beauty, Ethnic, Accessories, Footwear) so the store feels like Quickeee.

## Trade-offs

- We mirror Quickeee’s visual language without cloning proprietary page layouts pixel-for-pixel.
- Product imagery uses Unsplash stand-ins (with fallbacks) rather than CDN catalogue assets.
- Bottom mobile app nav from quickeee.com is simplified to header + footer for a web assignment flow.
