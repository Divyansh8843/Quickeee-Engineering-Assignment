import { describe, expect, it } from 'vitest'
import { calculatePriceSummary, FREE_DELIVERY_THRESHOLD, DELIVERY_FEE } from './priceCalculator'
import type { CartItem } from '../types/cart'
import type { Coupon } from '../types/coupon'

const item = (overrides: Partial<CartItem> = {}): CartItem => ({
  id: 'p01__m',
  productId: 'p01',
  brand: 'Test',
  name: 'Test Product',
  image: '',
  variantId: 'm',
  variantLabel: 'M',
  price: 500,
  mrp: 800,
  quantity: 1,
  ...overrides,
})

describe('calculatePriceSummary', () => {
  it('returns zeros for empty cart with no delivery fee', () => {
    const summary = calculatePriceSummary([])
    expect(summary.isEmpty).toBe(true)
    expect(summary.amountPayable).toBe(0)
    expect(summary.deliveryFee).toBe(0)
  })

  it('charges delivery below free threshold', () => {
    const summary = calculatePriceSummary([item({ price: 500, mrp: 800 })])
    expect(summary.deliveryFee).toBe(DELIVERY_FEE)
    expect(summary.amountForFreeDelivery).toBe(FREE_DELIVERY_THRESHOLD - 500)
    expect(summary.amountPayable).toBe(500 + DELIVERY_FEE)
  })

  it('gives free delivery at exactly ₹999', () => {
    const summary = calculatePriceSummary([item({ price: 999, mrp: 1200 })])
    expect(summary.isFreeDelivery).toBe(true)
    expect(summary.deliveryFee).toBe(0)
    expect(summary.amountPayable).toBe(999)
  })

  it('applies flat coupon and caps at subtotal', () => {
    const coupon: Coupon = {
      code: 'FLAT200',
      title: 'Flat',
      description: '',
      minOrderValue: 100,
      expiryDate: '2027-12-31',
      discountType: 'flat',
      discountValue: 200,
    }
    const summary = calculatePriceSummary(
      [item({ price: 150, mrp: 200, quantity: 1 })],
      coupon,
    )
    expect(summary.couponDiscount).toBe(150)
    expect(summary.amountPayable).toBe(0 + DELIVERY_FEE)
  })

  it('caps percentage coupon at maxDiscount', () => {
    const coupon: Coupon = {
      code: 'SAVE15',
      title: 'Save',
      description: '',
      minOrderValue: 100,
      expiryDate: '2027-12-31',
      discountType: 'percentage',
      discountValue: 15,
      maxDiscount: 300,
    }
    const summary = calculatePriceSummary(
      [item({ price: 3000, mrp: 4000, quantity: 1 })],
      coupon,
    )
    expect(summary.couponDiscount).toBe(300)
    expect(summary.deliveryFee).toBe(0)
    expect(summary.amountPayable).toBe(2700)
  })

  it('ignores zero-quantity items', () => {
    const summary = calculatePriceSummary([item({ quantity: 0 })])
    expect(summary.isEmpty).toBe(true)
  })
})
