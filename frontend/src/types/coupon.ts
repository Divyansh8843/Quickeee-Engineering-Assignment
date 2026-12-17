export type DiscountType = 'flat' | 'percentage'

export interface Coupon {
  code: string
  title: string
  description: string
  minOrderValue: number
  expiryDate: string
  discountType: DiscountType
  discountValue: number
  maxDiscount?: number
}

export type CouponUnavailableReason =
  | 'expired'
  | 'min_order'
  | 'already_applied'
  | 'invalid'

export interface CouponAvailability {
  coupon: Coupon
  available: boolean
  reason?: string
  remainingAmount?: number
}

export interface CouponValidationResult {
  valid: boolean
  error?: string
  discount?: number
  coupon?: Coupon
}
