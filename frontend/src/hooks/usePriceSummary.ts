import { useEffect, useMemo } from 'react'
import { useCartStore } from '../store/cartStore'
import { useCouponStore } from '../store/couponStore'
import { calculatePriceSummary } from '../utils/priceCalculator'

/**
 * Shared price summary across Bag, Coupons, Checkout.
 * Auto-removes coupon if cart changes invalidate it.
 */
export function usePriceSummary() {
  const items = useCartStore((s) => s.items)
  const appliedCode = useCouponStore((s) => s.appliedCode)
  const getAppliedCoupon = useCouponStore((s) => s.getAppliedCoupon)
  const revalidate = useCouponStore((s) => s.revalidate)

  const coupon = getAppliedCoupon()

  const summary = useMemo(
    () => calculatePriceSummary(items, coupon),
    [items, coupon],
  )

  useEffect(() => {
    // Recompute eligibility against product subtotal (before coupon)
    const base = calculatePriceSummary(items, null)
    revalidate(base.subtotal)
  }, [items, revalidate])

  return {
    items,
    summary,
    coupon,
    appliedCode,
  }
}
