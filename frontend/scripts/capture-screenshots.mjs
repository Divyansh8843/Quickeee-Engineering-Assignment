/**
 * Captures the five required screenshots (desktop + mobile)
 * into ../submission/screenshots
 *
 * Usage:
 *   APP_URL=https://quickeee-assignment-phi.vercel.app npm run screenshots
 *   (or leave APP_URL unset to use http://localhost:5173)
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

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]

await mkdir(outDir, { recursive: true })

const browser = await chromium.launch({ headless: true })

async function seedStorage(page) {
  await page.goto(base, { waitUntil: 'domcontentloaded' })
  await page.evaluate(
    ({ cart, coupon }) => {
      localStorage.setItem('quickeee-cart', JSON.stringify(cart))
      localStorage.setItem('quickeee-coupon', JSON.stringify(coupon))
    },
    { cart: seedCart, coupon: seedCoupon },
  )
}

async function waitReady(page) {
  await page.getByText(/Made with/i).first().waitFor({ timeout: 20000 })
  await page.waitForTimeout(700)
}

for (const vp of viewports) {
  const page = await browser.newPage({
    viewport: { width: vp.width, height: vp.height },
  })

  const shot = async (slug) => {
    const file = path.join(outDir, `${slug}-${vp.name}.png`)
    await page.screenshot({ path: file, fullPage: false })
    console.log('saved', file)
  }

  await page.goto(base, { waitUntil: 'networkidle' })
  await page.getByRole('heading', { name: /Christmas Mega Sale|Quickeee/i }).first().waitFor({
    timeout: 20000,
  })
  await page.getByText(/14 pieces|pieces/i).first().waitFor({ timeout: 15000 }).catch(() => {})
  await page.waitForTimeout(900)
  await shot('01-product-listing')

  await seedStorage(page)

  await page.goto(`${base}/bag`, { waitUntil: 'networkidle' })
  await page.getByRole('heading', { name: /shopping bag/i }).waitFor()
  await waitReady(page)
  await shot('02-shopping-bag')

  await page.goto(`${base}/coupons`, { waitUntil: 'networkidle' })
  await page.getByRole('heading', { name: /^coupons$/i }).waitFor()
  await waitReady(page)
  await shot('03-coupons')

  await page.goto(`${base}/checkout`, { waitUntil: 'networkidle' })
  await page.getByRole('heading', { name: /^checkout$/i }).waitFor()
  await page.getByRole('radio', { name: /UPI/i }).click()
  await page.getByRole('button', { name: /Google Pay/i }).click().catch(() => {})
  await waitReady(page)
  await shot('04-checkout')

  // Desktop: "Pay ₹…"; mobile sticky bar: "Pay now"
  const payBtn = page
    .getByRole('button', { name: /Pay ₹|Pay now/i })
    .filter({ hasNotText: /cash/i })
  await payBtn.last().scrollIntoViewIfNeeded()
  await payBtn.last().click({ force: true })
  await page.waitForURL('**/success/**', { timeout: 20000 })
  await page.getByRole('heading', { name: /order confirmed/i }).waitFor()
  await page.waitForTimeout(1000)
  await shot('05-payment-success')

  await page.close()
}

// Keep legacy unprefixed names = desktop for older docs
const fs = await import('node:fs/promises')
for (const slug of [
  '01-product-listing',
  '02-shopping-bag',
  '03-coupons',
  '04-checkout',
  '05-payment-success',
]) {
  await fs.copyFile(
    path.join(outDir, `${slug}-desktop.png`),
    path.join(outDir, `${slug}.png`),
  )
}

await browser.close()
console.log('Done — desktop + mobile screenshots in', outDir)
