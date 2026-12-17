import couponsData from '../data/coupons.json'
import type { Coupon } from '../types/coupon'
import {
  partitionCoupons,
  validateCouponCode,
} from '../utils/couponValidator'

const coupons = couponsData as Coupon[]

export function getAllCoupons(): Coupon[] {
  return coupons
}

export function getCouponByCode(code: string): Coupon | undefined {
  return coupons.find((c) => c.code.toUpperCase() === code.trim().toUpperCase())
}

export function listCouponAvailability(
  subtotal: number,
  appliedCode: string | null,
) {
  return partitionCoupons(coupons, subtotal, appliedCode)
}

export function applyCouponCode(code: string, subtotal: number) {
  return validateCouponCode(code, coupons, subtotal)
}
