# Design decisions — Quickeee

## Visual direction

UI is aligned with [quickeee.com](https://quickeee.com/): fashion-first, mobile-native energy, black/white surfaces, and Quickeee’s signature accent yellow `#FDE800`. Typography uses Inter for UI and Poppins for display — matching the live site’s Inter/Poppins stack.

Brand signals on every screen:

- Official Quickeee logo
- Delivery-in-minutes messaging + first-order promo strip
- SALE / Women / Men / Beauty catalog tabs
- Prominent “Search for Brands” bar
- Shop-by-category circular strip
- **Dark footer** (Shop / Help / Company) + Visa/Mastercard/RuPay/UPI
- Assignment footer: Made with ❤️ by Divyansh Agrawal

## Navbar

Sticky header with black promo strip, yellow location chip (“Delivery in 60 mins”), centered logo, wishlist/bag, SALE·Women·Men·Beauty tabs, and a full-width grey “Search for Brands” field — same hierarchy as quickeee.com.

## Hero

Mega-sale banner with Fashion. Now. badge + occasion / going-out / travel mood tiles, then circular category strip (Dresses, Ethnic, Jewellery, Perfumes…).

## Architecture / logic

Unchanged from the assignment architecture: Zustand stores, shared `priceCalculator` / `couponValidator` / `paymentValidator`, mock payment service. Catalogue products were switched to fashion categories (Women, Men, Beauty, Ethnic, Accessories, Footwear) so the store feels like Quickeee.

## Trade-offs

- We mirror Quickeee’s visual language without cloning proprietary page layouts pixel-for-pixel.
- Product imagery uses Unsplash stand-ins (with fallbacks) rather than CDN catalogue assets.
- Bottom mobile app nav from quickeee.com is simplified to header + footer for a web assignment flow.
