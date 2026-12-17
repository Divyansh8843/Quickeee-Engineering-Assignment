import { useEffect, useState } from 'react'
import type { Product, ProductVariant } from '../../types/product'
import { Button } from '../common/Button'
import { Modal } from '../common/Modal'
import { formatCurrency, discountPercent } from '../../utils/formatCurrency'
import { FALLBACK_IMAGE } from '../../services/productService'

interface VariantSelectorProps {
  product: Product | null
  open: boolean
  onClose: () => void
  onConfirm: (variant: ProductVariant) => void
  confirmLabel?: string
  initialVariantId?: string
}

export function VariantSelector({
  product,
  open,
  onClose,
  onConfirm,
  confirmLabel = 'Add to Bag',
  initialVariantId,
}: VariantSelectorProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [imgError, setImgError] = useState(false)

  useEffect(() => {
    if (!open || !product) return
    setImgError(false)
    setSelectedId(
      initialVariantId ??
        product.variants.find((v) => v.inStock)?.id ??
        null,
    )
  }, [open, product, initialVariantId])

  if (!product) return null

  const selected =
    product.variants.find((v) => v.id === selectedId) ?? null

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={`Select ${product.variantType}`}
      size="sm"
    >
      <div className="space-y-5">
        <div className="flex gap-4">
          <img
            src={imgError ? FALLBACK_IMAGE : product.image}
            alt={product.name}
            className="h-24 w-20 rounded-soft object-cover"
            onError={() => setImgError(true)}
          />
          <div>
            <p className="label-caps">{product.brand}</p>
            <p className="mt-1 font-medium text-charcoal-800">{product.name}</p>
            <div className="mt-2 flex flex-wrap items-baseline gap-2">
              <span className="font-semibold text-charcoal-800">
                {formatCurrency(product.price)}
              </span>
              <span className="text-sm text-charcoal-300 line-through">
                {formatCurrency(product.mrp)}
              </span>
              <span className="text-xs font-medium text-sage-600">
                {discountPercent(product.price, product.mrp)}% off
              </span>
            </div>
          </div>
        </div>

        <fieldset>
          <legend className="mb-2 text-sm font-medium text-charcoal-600">
            {product.variantType}
          </legend>
          <div className="flex flex-wrap gap-2">
            {product.variants.map((variant) => {
              const isSelected = selected?.id === variant.id
              return (
                <button
                  key={variant.id}
                  type="button"
                  disabled={!variant.inStock}
                  onClick={() => setSelectedId(variant.id)}
                  aria-pressed={isSelected}
                  className={[
                    'min-w-[3rem] rounded-soft border px-3 py-2 text-sm transition-colors',
                    !variant.inStock
                      ? 'cursor-not-allowed border-cream-200 text-charcoal-200 line-through'
                      : isSelected
                        ? 'border-charcoal-700 bg-charcoal-700 text-cream-50'
                        : 'border-cream-300 bg-white text-charcoal-700 hover:border-charcoal-400',
                  ].join(' ')}
                >
                  {variant.label}
                </button>
              )
            })}
          </div>
        </fieldset>

        <Button
          fullWidth
          size="lg"
          disabled={!selected}
          onClick={() => {
            if (selected) {
              onConfirm(selected)
              onClose()
            }
          }}
        >
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  )
}
