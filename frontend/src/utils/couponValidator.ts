import type {
  Coupon,
  CouponAvailability,
  CouponValidationResult,
} from '../types/coupon'

export function isCouponExpired(coupon: Coupon, now = new Date()): boolean {
  const expiry = new Date(coupon.expiryDate)
  expiry.setHours(23, 59, 59, 999)
  return now > expiry
}

export function calculateCouponDiscount(coupon: Coupon, subtotal: number): number {
  if (subtotal <= 0) return 0

  if (coupon.discountType === 'flat') {
    return Math.min(coupon.discountValue, subtotal)
  }

  const raw = (subtotal * coupon.discountValue) / 100
  const capped =
    coupon.maxDiscount !== undefined ? Math.min(raw, coupon.maxDiscount) : raw
  return Math.min(Math.round(capped), subtotal)
}

export function getCouponAvailability(
  coupon: Coupon,
  subtotal: number,
  appliedCode: string | null = null,
  now = new Date(),
): CouponAvailability {
  if (isCouponExpired(coupon, now)) {
    return {
      coupon,
      available: false,
      reason: 'This coupon has expired',
    }
  }

  if (appliedCode && appliedCode.toUpperCase() === coupon.code.toUpperCase()) {
    return {
      coupon,
      available: false,
      reason: 'Already applied to your bag',
    }
  }

  if (subtotal < coupon.minOrderValue) {
    const remaining = coupon.minOrderValue - subtotal
    return {
      coupon,
      available: false,
      reason: `Add ₹${remaining.toLocaleString('en-IN')} more to unlock`,
      remainingAmount: remaining,
    }
  }

  return { coupon, available: true }
}

/**
 * Validate a coupon code against the central coupon dataset.
 * Never trust a code merely because the user typed it.
 */
export function validateCouponCode(
  code: string,
  coupons: Coupon[],
  subtotal: number,
  now = new Date(),
): CouponValidationResult {
  const normalised = code.trim().toUpperCase()

  if (!normalised) {
    return { valid: false, error: 'Enter a coupon code' }
  }

  const coupon = coupons.find((c) => c.code.toUpperCase() === normalised)

  if (!coupon) {
    return { valid: false, error: 'Invalid coupon code' }
  }

  if (isCouponExpired(coupon, now)) {
    return { valid: false, error: 'This coupon has expired' }
  }

  if (subtotal < coupon.minOrderValue) {
    const remaining = coupon.minOrderValue - subtotal
    return {
      valid: false,
      error: `Add ₹${remaining.toLocaleString('en-IN')} more to use this coupon`,
    }
  }

  const discount = calculateCouponDiscount(coupon, subtotal)
  if (discount <= 0) {
    return { valid: false, error: 'Coupon cannot be applied to this order' }
  }

  return { valid: true, discount, coupon }
}

export function partitionCoupons(
  coupons: Coupon[],
  subtotal: number,
  appliedCode: string | null,
  now = new Date(),
): { available: CouponAvailability[]; unavailable: CouponAvailability[] } {
  const results = coupons.map((c) =>
    getCouponAvailability(c, subtotal, appliedCode, now),
  )
  return {
    available: results.filter((r) => r.available),
    unavailable: results.filter((r) => !r.available),
  }
}
