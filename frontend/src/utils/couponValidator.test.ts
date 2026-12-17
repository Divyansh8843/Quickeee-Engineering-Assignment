import { describe, expect, it } from 'vitest'
import {
  calculateCouponDiscount,
  validateCouponCode,
  getCouponAvailability,
} from './couponValidator'
import type { Coupon } from '../types/coupon'

const flat: Coupon = {
  code: 'QUICK100',
  title: 'Quick',
  description: '₹100 off',
  minOrderValue: 499,
  expiryDate: '2027-12-31',
  discountType: 'flat',
  discountValue: 100,
}

const expired: Coupon = {
  ...flat,
  code: 'EXPIRED50',
  expiryDate: '2024-01-01',
}

describe('couponValidator', () => {
  it('rejects unknown codes', () => {
    const result = validateCouponCode('NOPE', [flat], 1000)
    expect(result.valid).toBe(false)
    expect(result.error).toMatch(/invalid/i)
  })

  it('rejects below minimum order', () => {
    const result = validateCouponCode('QUICK100', [flat], 100)
    expect(result.valid).toBe(false)
    expect(result.error).toMatch(/add/i)
  })

  it('rejects expired coupons', () => {
    const result = validateCouponCode('EXPIRED50', [expired], 1000)
    expect(result.valid).toBe(false)
    expect(result.error).toMatch(/expired/i)
  })

  it('accepts valid coupon', () => {
    const result = validateCouponCode('quick100', [flat], 500)
    expect(result.valid).toBe(true)
    expect(result.discount).toBe(100)
  })

  it('shows remaining amount to unlock', () => {
    const availability = getCouponAvailability(flat, 200)
    expect(availability.available).toBe(false)
    expect(availability.remainingAmount).toBe(299)
  })

  it('calculates percentage with cap', () => {
    const pct: Coupon = {
      code: 'SAVE15',
      title: 'Save',
      description: '',
      minOrderValue: 0,
      expiryDate: '2027-12-31',
      discountType: 'percentage',
      discountValue: 15,
      maxDiscount: 300,
    }
    expect(calculateCouponDiscount(pct, 5000)).toBe(300)
    expect(calculateCouponDiscount(pct, 1000)).toBe(150)
  })
})
