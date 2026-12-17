import type { CartItem, PriceSummary } from '../types/cart'
import type { Coupon } from '../types/coupon'
import { calculateCouponDiscount } from './couponValidator'

export const FREE_DELIVERY_THRESHOLD = 999
export const DELIVERY_FEE = 49

/**
 * Centralized price calculation used by Bag, Coupons, Checkout and Success.
 *
 * Rules:
 * - Empty cart → all zeros, no delivery fee
 * - Product discount = sum(mrp - price) * qty
 * - Coupon applies to selling-price subtotal (after product discount)
 * - Free delivery when subtotal (after product discount, before coupon) ≥ ₹999
 * - Delivery fee ₹49 otherwise
 * - Coupon discount never exceeds subtotal
 */
export function calculatePriceSummary(
  items: CartItem[],
  coupon: Coupon | null = null,
): PriceSummary {
  const validItems = items.filter((item) => item.quantity > 0)

  if (validItems.length === 0) {
    return {
      totalMrp: 0,
      productDiscount: 0,
      couponDiscount: 0,
      deliveryFee: 0,
      amountPayable: 0,
      itemCount: 0,
      subtotal: 0,
      amountForFreeDelivery: FREE_DELIVERY_THRESHOLD,
      isFreeDelivery: false,
      isEmpty: true,
    }
  }

  let totalMrp = 0
  let subtotal = 0
  let itemCount = 0

  for (const item of validItems) {
    const qty = Math.max(0, Math.floor(item.quantity))
    totalMrp += item.mrp * qty
    subtotal += item.price * qty
    itemCount += qty
  }

  const productDiscount = Math.max(0, totalMrp - subtotal)
  const couponDiscount = coupon
    ? Math.min(calculateCouponDiscount(coupon, subtotal), subtotal)
    : 0

  const afterCoupon = Math.max(0, subtotal - couponDiscount)
  const isFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD
  const deliveryFee = isFreeDelivery ? 0 : DELIVERY_FEE
  const amountForFreeDelivery = isFreeDelivery
    ? 0
    : Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal)

  return {
    totalMrp,
    productDiscount,
    couponDiscount,
    deliveryFee,
    amountPayable: afterCoupon + deliveryFee,
    itemCount,
    subtotal,
    amountForFreeDelivery,
    isFreeDelivery,
    isEmpty: false,
  }
}

export function makeCartItemId(productId: string, variantId: string): string {
  return `${productId}__${variantId}`
}
