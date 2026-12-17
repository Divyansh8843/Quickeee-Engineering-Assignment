import type { PriceSummary } from '../../types/cart'
import { formatCurrency } from '../../utils/formatCurrency'
import { Truck } from 'lucide-react'

interface PriceBreakdownProps {
  summary: PriceSummary
  couponCode?: string | null
  compact?: boolean
}

export function PriceBreakdown({
  summary,
  couponCode,
  compact = false,
}: PriceBreakdownProps) {
  if (summary.isEmpty) {
    return (
      <div className="rounded-soft border border-cream-200 bg-white p-4">
        <p className="text-sm text-charcoal-400">No items in bag</p>
        <div className="mt-3 flex justify-between font-semibold">
          <span>Amount payable</span>
          <span>{formatCurrency(0)}</span>
        </div>
      </div>
    )
  }

  return (
    <div
      className={[
        'rounded-soft border border-cream-200 bg-white',
        compact ? 'p-4' : 'p-5',
      ].join(' ')}
    >
      {!summary.isFreeDelivery && summary.amountForFreeDelivery > 0 && (
        <div className="mb-4 flex items-start gap-2 rounded-soft bg-cream-100 px-3 py-2.5 text-sm text-charcoal-600">
          <Truck className="mt-0.5 h-4 w-4 shrink-0 text-coral-500" aria-hidden />
          <p>
            Add{' '}
            <span className="font-semibold text-coral-600">
              {formatCurrency(summary.amountForFreeDelivery)}
            </span>{' '}
            more for free delivery
          </p>
        </div>
      )}

      {summary.isFreeDelivery && (
        <div className="mb-4 flex items-start gap-2 rounded-soft bg-sage-500/10 px-3 py-2.5 text-sm text-sage-600">
          <Truck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          <p>Yay! You get free delivery on this order</p>
        </div>
      )}

      <h3 className={compact ? 'sr-only' : 'mb-3 font-display text-lg text-charcoal-800'}>
        Price details
      </h3>

      <dl className="space-y-2.5 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-charcoal-400">
            Total MRP ({summary.itemCount}{' '}
            {summary.itemCount === 1 ? 'item' : 'items'})
          </dt>
          <dd className="tabular-nums text-charcoal-700">
            {formatCurrency(summary.totalMrp)}
          </dd>
        </div>

        <div className="flex justify-between gap-4">
          <dt className="text-charcoal-400">Product discount</dt>
          <dd className="tabular-nums text-sage-600">
            −{formatCurrency(summary.productDiscount)}
          </dd>
        </div>

        {summary.couponDiscount > 0 && (
          <div className="flex justify-between gap-4">
            <dt className="text-charcoal-400">
              Coupon discount
              {couponCode ? ` (${couponCode})` : ''}
            </dt>
            <dd className="tabular-nums text-sage-600">
              −{formatCurrency(summary.couponDiscount)}
            </dd>
          </div>
        )}

        <div className="flex justify-between gap-4">
          <dt className="text-charcoal-400">Delivery fee</dt>
          <dd className="tabular-nums text-charcoal-700">
            {summary.deliveryFee === 0 ? (
              <span className="text-sage-600">FREE</span>
            ) : (
              formatCurrency(summary.deliveryFee)
            )}
          </dd>
        </div>

        <div className="divider pt-3">
          <div className="flex justify-between gap-4 pt-3 text-base font-semibold text-charcoal-800">
            <dt>Amount payable</dt>
            <dd className="tabular-nums">{formatCurrency(summary.amountPayable)}</dd>
          </div>
        </div>
      </dl>

      {summary.productDiscount + summary.couponDiscount > 0 && (
        <p className="mt-3 text-xs font-medium text-sage-600">
          You&apos;re saving{' '}
          {formatCurrency(summary.productDiscount + summary.couponDiscount)} on
          this order
        </p>
      )}
    </div>
  )
}
