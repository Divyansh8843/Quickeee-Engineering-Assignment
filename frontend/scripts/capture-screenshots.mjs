/**
 * Captures the five required screenshots into ../submission/screenshots
 */
import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.resolve(__dirname, '../../submission/screenshots')
const base = process.env.APP_URL ?? 'http://localhost:5173'

const seedCart = {
  state: {
    items: [
      {
        id: 'p02__uk8',
        productId: 'p02',
        brand: 'Terra Foot',
        name: 'Minimal Leather Sneakers',
        image:
          'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80',
        variantId: 'uk8',
        variantLabel: 'UK 8',
        price: 3499,
        mrp: 4999,
        quantity: 1,
      },
      {
        id: 'p01__m',
        productId: 'p01',
        brand: 'Loom & Loom',
        name: 'Handloom Cotton Kurta',
        image:
          'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80',
        variantId: 'm',
        variantLabel: 'M',
        price: 1899,
        mrp: 2799,
        quantity: 1,
      },
    ],
  },
  version: 0,
}

const seedCoupon = {
  state: { appliedCode: 'WELCOME200' },
  version: 0,
}

await mkdir(outDir, { recursive: true })

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })

async function shot(name) {
  const file = path.join(outDir, name)
  await page.screenshot({ path: file, fullPage: false })
  console.log('saved', file)
}

// 01 Listing
await page.goto(base, { waitUntil: 'networkidle' })
await page.getByText('14 pieces').waitFor({ timeout: 15000 })
await page.waitForTimeout(600)
await shot('01-product-listing.png')

// Seed cart + coupon for remaining screens
await page.evaluate(
  ({ cart, coupon }) => {
    localStorage.setItem('nova-market-cart', JSON.stringify(cart))
    localStorage.setItem('nova-market-coupon', JSON.stringify(coupon))
  },
  { cart: seedCart, coupon: seedCoupon },
)

// 02 Bag
await page.goto(`${base}/bag`, { waitUntil: 'networkidle' })
await page.getByRole('heading', { name: /shopping bag/i }).waitFor()
await page.waitForTimeout(500)
await shot('02-shopping-bag.png')

// 03 Coupons
await page.goto(`${base}/coupons`, { waitUntil: 'networkidle' })
await page.getByRole('heading', { name: /^coupons$/i }).waitFor()
await page.waitForTimeout(500)
await shot('03-coupons.png')

// 04 Checkout
await page.goto(`${base}/checkout`, { waitUntil: 'networkidle' })
await page.getByRole('heading', { name: /^checkout$/i }).waitFor()
await page.getByRole('radio', { name: /UPI/i }).click()
await page.waitForTimeout(500)
await shot('04-checkout.png')

// 05 Success via mock pay
await page.getByRole('button', { name: /Pay ₹/ }).click()
await page.waitForURL('**/success/**', { timeout: 15000 })
await page.getByRole('heading', { name: /order confirmed/i }).waitFor()
await page.waitForTimeout(900)
await shot('05-payment-success.png')

await browser.close()
console.log('Done')
