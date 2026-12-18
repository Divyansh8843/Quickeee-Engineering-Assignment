/**
 * Records a ~1–2 min demo video of the full shopping flow.
 * Output: ../submission/demo-flow.webm
 *
 * Usage:
 *   APP_URL=https://quickeee-assignment-phi.vercel.app npm run demo:record
 */
import { chromium } from 'playwright'
import { mkdir, rename } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const outDir = path.resolve(__dirname, '../../submission')
const base = process.env.APP_URL ?? 'http://localhost:5173'

await mkdir(outDir, { recursive: true })

const browser = await chromium.launch({ headless: true })
const context = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  recordVideo: { dir: outDir, size: { width: 1280, height: 800 } },
})
const page = await context.newPage()
const pause = (ms) => page.waitForTimeout(ms)

console.log('Recording against', base)

// —— 01 Listing ——
await page.goto(base, { waitUntil: 'networkidle' })
await page.getByText(/14 pieces|pieces/i).first().waitFor({ timeout: 20000 })
await pause(1000)

await page.getByPlaceholder(/Search products/i).fill('sneaker')
await pause(900)
await page.getByPlaceholder(/Search products/i).fill('')
await pause(400)

await page.locator('select').nth(0).selectOption('price-asc')
await pause(700)
await page.getByRole('button', { name: 'Footwear', exact: true }).click()
await pause(800)

const sneakerAdd = page.getByRole('button', {
  name: /Add Autograph Slip-On Sneakers to bag/i,
})
await sneakerAdd.scrollIntoViewIfNeeded()
await sneakerAdd.click()
await pause(500)
await page.getByRole('button', { name: 'UK 8', exact: true }).click()
await page.getByRole('button', { name: 'Add to Bag', exact: true }).click()
await pause(900)

await page.getByRole('button', { name: 'Footwear', exact: true }).click()
await pause(300)
await page.getByRole('button', { name: 'Women', exact: true }).click()
await pause(700)

const topAdd = page.getByRole('button', {
  name: /Add Puff Sleeve Cotton Top to bag/i,
})
await topAdd.scrollIntoViewIfNeeded()
await topAdd.click()
await pause(400)
await page.getByRole('button', { name: 'M', exact: true }).click()
await page.getByRole('button', { name: 'Add to Bag', exact: true }).click()
await pause(1000)

// —— 02 Bag ——
await page.getByRole('link', { name: /Bag,/i }).click()
await page.getByRole('heading', { name: /shopping bag/i }).waitFor()
await pause(1200)
await page.getByRole('button', { name: '+', exact: true }).first().click().catch(() => {})
await pause(600)

// —— 03 Coupons ——
await page.getByRole('link', { name: /coupon|Apply coupon|Change coupon/i }).first().click()
await page.getByRole('heading', { name: /^coupons$/i }).waitFor()
await pause(1000)

const codeInput = page.getByPlaceholder(/ENTER CODE|code/i)
if (await codeInput.isVisible().catch(() => false)) {
  await codeInput.fill('WELCOME200')
  await page.getByRole('button', { name: /^Apply$/i }).first().click()
  await pause(1200)
} else {
  await page.getByRole('button', { name: /^Apply$/i }).first().click()
  await pause(1200)
}

if (!page.url().includes('/bag')) {
  await page.goto(`${base}/bag`, { waitUntil: 'networkidle' })
}
await pause(900)

// —— 04 Checkout ——
await page.getByRole('link', { name: /Proceed to checkout/i })
  .or(page.getByRole('button', { name: /Proceed to checkout/i }))
  .first()
  .click()
await page.getByRole('heading', { name: /^checkout$/i }).waitFor()
await pause(800)
await page.getByRole('radio', { name: /UPI/i }).click()
await pause(500)
await page.getByRole('button', { name: /Google Pay/i }).click()
await pause(800)
await page
  .getByRole('button', { name: /Pay ₹|Pay now/i })
  .filter({ hasNotText: /cash/i })
  .last()
  .click()

// —— 05 Success ——
await page.waitForURL('**/success/**', { timeout: 25000 })
await page.getByRole('heading', { name: /order confirmed/i }).waitFor()
await pause(2200)
await page.getByRole('button', { name: /Continue shopping/i }).click()
await pause(1500)

const videoPath = await page.video().path()
await context.close()
await browser.close()

const target = path.join(outDir, 'demo-flow.webm')
await rename(videoPath, target)
console.log('Saved demo video →', target)
