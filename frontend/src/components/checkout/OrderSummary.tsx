import type { CartItem, PriceSummary } from '../../types/cart'
import { formatCurrency } from '../../utils/formatCurrency'
import { PriceBreakdown } from '../bag/PriceBreakdown'
import { FALLBACK_IMAGE } from '../../services/productService'
import { useState } from 'react'

interface OrderSummaryProps {
  items: CartItem[]
  summary: PriceSummary
  couponCode?: string | null
  sticky?: boolean
}

export function OrderSummary({
  items,
  summary,
  couponCode,
  sticky = false,
}: OrderSummaryProps) {
  return (
    <aside
      className={[
        'space-y-4',
        sticky ? 'lg:sticky lg:top-24' : '',
      ].join(' ')}
    >
      <div className="rounded-soft border border-cream-200 bg-white p-4">
        <h2 className="font-display text-lg text-charcoal-800">Order summary</h2>
        <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto">
          {items.map((item) => (
            <OrderLine key={item.id} item={item} />
          ))}
        </ul>
      </div>
      <PriceBreakdown summary={summary} couponCode={couponCode} compact />
    </aside>
  )
}

function OrderLine({ item }: { item: CartItem }) {
  const [imgError, setImgError] = useState(false)
  return (
    <li className="flex gap-3">
      <img
        src={imgError ? FALLBACK_IMAGE : item.image}
        alt=""
        className="h-14 w-12 rounded object-cover"
        onError={() => setImgError(true)}
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-charcoal-800">{item.name}</p>
        <p className="text-xs text-charcoal-400">
          {item.variantLabel} · Qty {item.quantity}
        </p>
      </div>
      <p className="shrink-0 text-sm tabular-nums text-charcoal-700">
        {formatCurrency(item.price * item.quantity)}
      </p>
    </li>
  )
}
