import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { listCouponAvailability } from '../services/couponService'
import { useCouponStore } from '../store/couponStore'
import { usePriceSummary } from '../hooks/usePriceSummary'
import { CouponCard } from '../components/coupons/CouponCard'
import { CouponInput } from '../components/coupons/CouponInput'
import { Button } from '../components/common/Button'
import { formatCurrency } from '../utils/formatCurrency'
import { calculatePriceSummary } from '../utils/priceCalculator'

export function Coupons() {
  const navigate = useNavigate()
  const { items, summary, appliedCode } = usePriceSummary()
  const applyCoupon = useCouponStore((s) => s.applyCoupon)
  const removeCoupon = useCouponStore((s) => s.removeCoupon)

  // Coupon min-order is checked against product subtotal (before coupon)
  const baseSubtotal = useMemo(
    () => calculatePriceSummary(items, null).subtotal,
    [items],
  )

  const { available, unavailable } = useMemo(
    () => listCouponAvailability(baseSubtotal, appliedCode),
    [baseSubtotal, appliedCode],
  )

  const handleApply = (code: string) => {
    const result = applyCoupon(code, baseSubtotal)
    if (!result.success) {
      return { success: false, error: result.error }
    }
    toast.success(`${result.coupon?.code} applied`)
    navigate('/bag')
    return { success: true }
  }

  return (
    <div className="page-shell py-8 sm:py-10">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-display-sm text-charcoal-800 sm:text-display-md">
            Coupons
          </h1>
          <p className="mt-1 text-sm text-charcoal-400">
            Bag subtotal: {formatCurrency(baseSubtotal)}
            {summary.couponDiscount > 0 && (
              <> · Saving {formatCurrency(summary.couponDiscount)}</>
            )}
          </p>
        </div>
        <Button variant="ghost" onClick={() => navigate('/bag')}>
          Back to bag
        </Button>
      </header>

      <div className="mb-8 max-w-lg rounded-soft border border-cream-200 bg-white p-4 sm:p-5">
        <CouponInput onApply={handleApply} disabled={items.length === 0} />
        {appliedCode && (
          <button
            type="button"
            className="mt-3 text-sm text-coral-600 hover:text-coral-700"
            onClick={() => {
              removeCoupon()
              toast('Coupon removed')
            }}
          >
            Remove applied coupon ({appliedCode})
          </button>
        )}
      </div>

      {items.length === 0 && (
        <p className="mb-6 text-sm text-charcoal-400">
          Add items to your bag to unlock offers.
        </p>
      )}

      <section className="mb-10">
        <h2 className="mb-4 label-caps text-sage-600">Available</h2>
        {available.length === 0 ? (
          <p className="text-sm text-charcoal-400">
            No coupons available for your current bag total.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {available.map((item) => (
              <CouponCard
                key={item.coupon.code}
                availability={item}
                onApply={(code) => {
                  handleApply(code)
                }}
                applied={appliedCode === item.coupon.code}
              />
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-4 label-caps text-charcoal-400">Unavailable</h2>
        {unavailable.length === 0 ? (
          <p className="text-sm text-charcoal-400">All coupons are available.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {unavailable.map((item) => (
              <CouponCard
                key={item.coupon.code}
                availability={item}
                onApply={() => undefined}
                applied={appliedCode === item.coupon.code}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
