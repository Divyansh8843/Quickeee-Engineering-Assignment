import type { Order } from '../../types/order'
import { formatCurrency } from '../../utils/formatCurrency'
import {
  formatDeliveryDate,
  formatOrderDate,
} from '../../utils/generateOrderId'
import { FALLBACK_IMAGE } from '../../services/productService'
import { useState } from 'react'

interface OrderDetailsProps {
  order: Order
}

export function OrderDetails({ order }: OrderDetailsProps) {
  return (
    <div className="space-y-6">
      <dl className="grid gap-4 rounded-soft border border-cream-200 bg-white p-5 sm:grid-cols-2">
        <Detail label="Order ID" value={order.id} mono />
        <Detail label="Transaction ID" value={order.transactionId} mono />
        <Detail label="Amount paid" value={formatCurrency(order.amountPaid)} />
        <Detail label="Payment method" value={order.paymentLabel} />
        <Detail label="Order placed" value={formatOrderDate(order.createdAt)} />
        <Detail
          label="Estimated delivery"
          value={formatDeliveryDate(order.estimatedDelivery)}
        />
      </dl>

      <div className="rounded-soft border border-cream-200 bg-white p-5">
        <h3 className="font-display text-lg text-charcoal-800">Items ordered</h3>
        <ul className="mt-4 divide-y divide-cream-200">
          {order.items.map((item, index) => (
            <OrderItemRow key={`${item.productId}-${item.variantLabel}-${index}`} item={item} />
          ))}
        </ul>
      </div>

      <div className="rounded-soft border border-cream-200 bg-white p-5">
        <h3 className="font-display text-lg text-charcoal-800">Delivering to</h3>
        <p className="mt-2 font-medium text-charcoal-700">{order.address.fullName}</p>
        <p className="text-sm text-charcoal-500">
          {order.address.line1}
          {order.address.line2 ? `, ${order.address.line2}` : ''}
        </p>
        <p className="text-sm text-charcoal-500">
          {order.address.city}, {order.address.state} — {order.address.pincode}
        </p>
      </div>
    </div>
  )
}

function Detail({
  label,
  value,
  mono,
}: {
  label: string
  value: string
  mono?: boolean
}) {
  return (
    <div>
      <dt className="label-caps">{label}</dt>
      <dd
        className={[
          'mt-1 text-sm text-charcoal-800',
          mono ? 'font-mono text-xs sm:text-sm' : 'font-medium',
        ].join(' ')}
      >
        {value}
      </dd>
    </div>
  )
}

function OrderItemRow({
  item,
}: {
  item: Order['items'][number]
}) {
  const [imgError, setImgError] = useState(false)
  return (
    <li className="flex gap-3 py-3 first:pt-0 last:pb-0">
      <img
        src={imgError ? FALLBACK_IMAGE : item.image}
        alt=""
        className="h-16 w-14 rounded object-cover"
        onError={() => setImgError(true)}
      />
      <div className="min-w-0 flex-1">
        <p className="font-medium text-charcoal-800">{item.name}</p>
        <p className="text-sm text-charcoal-400">
          {item.brand} · {item.variantLabel} · Qty {item.quantity}
        </p>
      </div>
      <p className="text-sm font-medium tabular-nums">
        {formatCurrency(item.price * item.quantity)}
      </p>
    </li>
  )
}
