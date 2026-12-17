import { Tag } from 'lucide-react'
import type { CouponAvailability } from '../../types/coupon'
import { formatCurrency } from '../../utils/formatCurrency'
import { Button } from '../common/Button'

interface CouponCardProps {
  availability: CouponAvailability
  onApply: (code: string) => void
  applied?: boolean
}

export function CouponCard({ availability, onApply, applied }: CouponCardProps) {
  const { coupon, available, reason } = availability
  const discountLabel =
    coupon.discountType === 'flat'
      ? `${formatCurrency(coupon.discountValue)} off`
      : `${coupon.discountValue}% off${
          coupon.maxDiscount ? ` (max ${formatCurrency(coupon.maxDiscount)})` : ''
        }`

  return (
    <article
      className={[
        'rounded-soft border p-4 transition-colors',
        available
          ? 'border-cream-300 bg-white'
          : 'border-cream-200 bg-cream-100/60 opacity-80',
      ].join(' ')}
    >
      <div className="flex items-start gap-3">
        <div
          className={[
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-soft',
            available ? 'bg-coral-50 text-coral-500' : 'bg-cream-200 text-charcoal-300',
          ].join(' ')}
        >
          <Tag className="h-4 w-4" aria-hidden />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded border border-dashed border-charcoal-300 px-2 py-0.5 font-mono text-xs font-semibold tracking-wide text-charcoal-700">
              {coupon.code}
            </span>
            <span className="text-xs font-medium text-sage-600">{discountLabel}</span>
          </div>
          <h3 className="mt-2 font-medium text-charcoal-800">{coupon.title}</h3>
          <p className="mt-1 text-sm text-charcoal-400">{coupon.description}</p>
          <p className="mt-2 text-xs text-charcoal-300">
            Min. order {formatCurrency(coupon.minOrderValue)} · Expires{' '}
            {new Date(coupon.expiryDate).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </p>

          {!available && reason && (
            <p className="mt-2 text-sm text-coral-600" role="status">
              {reason}
            </p>
          )}
        </div>
      </div>

      <div className="mt-4">
        {applied ? (
          <p className="text-sm font-medium text-sage-600">Applied to your bag</p>
        ) : (
          <Button
            fullWidth
            variant={available ? 'outline' : 'ghost'}
            size="sm"
            disabled={!available}
            onClick={() => onApply(coupon.code)}
          >
            Apply
          </Button>
        )}
      </div>
    </article>
  )
}
