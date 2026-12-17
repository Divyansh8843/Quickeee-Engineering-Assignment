import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Coupon } from '../types/coupon'
import { getCouponByCode } from '../services/couponService'
import { validateCouponCode } from '../utils/couponValidator'
import { getAllCoupons } from '../services/couponService'

interface CouponState {
  appliedCode: string | null
  applyCoupon: (
    code: string,
    subtotal: number,
  ) => { success: boolean; error?: string; coupon?: Coupon }
  removeCoupon: () => void
  getAppliedCoupon: () => Coupon | null
  /** Re-validate after cart changes; auto-remove if no longer valid */
  revalidate: (subtotal: number) => void
}

export const useCouponStore = create<CouponState>()(
  persist(
    (set, get) => ({
      appliedCode: null,

      applyCoupon: (code, subtotal) => {
        const result = validateCouponCode(code, getAllCoupons(), subtotal)
        if (!result.valid || !result.coupon) {
          return { success: false, error: result.error }
        }
        set({ appliedCode: result.coupon.code })
        return { success: true, coupon: result.coupon }
      },

      removeCoupon: () => set({ appliedCode: null }),

      getAppliedCoupon: () => {
        const code = get().appliedCode
        if (!code) return null
        return getCouponByCode(code) ?? null
      },

      revalidate: (subtotal) => {
        const code = get().appliedCode
        if (!code) return
        const result = validateCouponCode(code, getAllCoupons(), subtotal)
        if (!result.valid) {
          set({ appliedCode: null })
        }
      },
    }),
    {
      name: 'nova-market-coupon',
      partialize: (state) => ({ appliedCode: state.appliedCode }),
    },
  ),
)
