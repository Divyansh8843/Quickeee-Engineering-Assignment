import { useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import type { CartItem } from '../../types/cart'
import type { Product, ProductVariant } from '../../types/product'
import { formatCurrency } from '../../utils/formatCurrency'
import { FALLBACK_IMAGE, getProductById } from '../../services/productService'
import { QuantityStepper } from './QuantityStepper'
import { VariantSelector } from '../products/VariantSelector'

interface BagItemProps {
  item: CartItem
  onQuantityChange: (id: string, quantity: number) => void
  onRemove: (id: string) => void
  onVariantChange: (
    itemId: string,
    product: Product,
    variant: ProductVariant,
  ) => void
}

export function BagItem({
  item,
  onQuantityChange,
  onRemove,
  onVariantChange,
}: BagItemProps) {
  const [imgError, setImgError] = useState(false)
  const [editing, setEditing] = useState(false)
  const product = getProductById(item.productId)

  return (
    <article className="flex gap-4 border-b border-cream-200 py-5 last:border-0">
      <img
        src={imgError ? FALLBACK_IMAGE : item.image}
        alt={item.name}
        className="h-28 w-[5.5rem] shrink-0 rounded-soft object-cover sm:h-32 sm:w-24"
        onError={() => setImgError(true)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="label-caps">{item.brand}</p>
            <h3 className="mt-0.5 truncate font-medium text-charcoal-800">
              {item.name}
            </h3>
            <button
              type="button"
              onClick={() => product && setEditing(true)}
              className="mt-1 inline-flex items-center gap-1 text-sm text-charcoal-400 hover:text-charcoal-700"
              disabled={!product}
            >
              {item.variantLabel}
              <Pencil className="h-3 w-3" aria-hidden />
              <span className="sr-only">Edit variant</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onRemove(item.id)}
            className="rounded-soft p-2 text-charcoal-300 hover:bg-cream-200 hover:text-coral-600"
            aria-label={`Remove ${item.name}`}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
          <QuantityStepper
            value={item.quantity}
            onChange={(qty) => onQuantityChange(item.id, qty)}
            label={`Quantity for ${item.name}`}
          />
          <div className="text-right">
            <p className="font-semibold tabular-nums text-charcoal-800">
              {formatCurrency(item.price * item.quantity)}
            </p>
            <p className="text-xs text-charcoal-300 line-through tabular-nums">
              {formatCurrency(item.mrp * item.quantity)}
            </p>
          </div>
        </div>
      </div>

      {product && (
        <VariantSelector
          product={product}
          open={editing}
          onClose={() => setEditing(false)}
          initialVariantId={item.variantId}
          confirmLabel="Update variant"
          onConfirm={(variant) => onVariantChange(item.id, product, variant)}
        />
      )}
    </article>
  )
}
