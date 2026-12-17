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
        id: 'p12__uk8',
        productId: 'p12',
        brand: 'Lotto',
        name: 'Autograph Slip-On Sneakers',
        image:
          'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80',
        variantId: 'uk8',
        variantLabel: 'UK 8',
        price: 4499,
        mrp: 4999,
        quantity: 1,
      },
      {
        id: 'p01__m',
        productId: 'p01',
        brand: 'Tokyo Talkies',
        name: 'Puff Sleeve Cotton Top',
        image:
          'https://images.unsplash.com/photo-1485230405346-71acb9518d9c?w=800&q=80',
        variantId: 'm',
        variantLabel: 'M',
        price: 749,
        mrp: 2299,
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

await page.goto(base, { waitUntil: 'networkidle' })
await page.getByRole('heading', { name: 'Quickeee', exact: true }).waitFor({ timeout: 15000 })
await page.waitForTimeout(800)
await shot('01-product-listing.png')

await page.evaluate(
  ({ cart, coupon }) => {
    localStorage.setItem('quickeee-cart', JSON.stringify(cart))
    localStorage.setItem('quickeee-coupon', JSON.stringify(coupon))
  },
  { cart: seedCart, coupon: seedCoupon },
)

await page.goto(`${base}/bag`, { waitUntil: 'networkidle' })
await page.getByRole('heading', { name: /shopping bag/i }).waitFor()
await page.waitForTimeout(500)
await shot('02-shopping-bag.png')

await page.goto(`${base}/coupons`, { waitUntil: 'networkidle' })
await page.getByRole('heading', { name: /^coupons$/i }).waitFor()
await page.waitForTimeout(500)
await shot('03-coupons.png')

await page.goto(`${base}/checkout`, { waitUntil: 'networkidle' })
await page.getByRole('heading', { name: /^checkout$/i }).waitFor()
await page.getByRole('radio', { name: /UPI/i }).click()
await page.waitForTimeout(500)
await shot('04-checkout.png')

await page.getByRole('button', { name: /Pay ₹/ }).click()
await page.waitForURL('**/success/**', { timeout: 15000 })
await page.getByRole('heading', { name: /order confirmed/i }).waitFor()
await page.waitForTimeout(900)
await shot('05-payment-success.png')

await browser.close()
console.log('Done')
