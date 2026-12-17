import { useState } from 'react'
import { motion } from 'motion/react'
import type { Product, ProductVariant } from '../../types/product'
import { formatCurrency, discountPercent } from '../../utils/formatCurrency'
import { FALLBACK_IMAGE } from '../../services/productService'
import { Button } from '../common/Button'
import { VariantSelector } from './VariantSelector'

interface ProductCardProps {
  product: Product
  onAddToBag: (product: Product, variant: ProductVariant) => void
  index?: number
}

export function ProductCard({ product, onAddToBag, index = 0 }: ProductCardProps) {
  const [imgError, setImgError] = useState(false)
  const [selecting, setSelecting] = useState(false)
  const discount = discountPercent(product.price, product.mrp)

  const handleQuickAdd = () => {
    const inStock = product.variants.filter((v) => v.inStock)
    if (inStock.length === 1) {
      onAddToBag(product, inStock[0])
      return
    }
    setSelecting(true)
  }

  return (
    <>
      <motion.article
        className="group flex flex-col"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: Math.min(index * 0.04, 0.3), duration: 0.35 }}
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-soft bg-cream-200">
          <img
            src={imgError ? FALLBACK_IMAGE : product.image}
            alt={`${product.brand} ${product.name}`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
            onError={() => setImgError(true)}
          />
          {discount > 0 && (
            <span className="absolute left-3 top-3 bg-charcoal-800 px-2 py-1 text-[11px] font-semibold uppercase tracking-wide text-cream-50">
              {discount}% off
            </span>
          )}
        </div>

        <div className="mt-3 flex flex-1 flex-col">
          <p className="label-caps">{product.brand}</p>
          <h3 className="mt-1 text-sm font-medium text-charcoal-800 sm:text-[15px]">
            {product.name}
          </h3>
          <p className="mt-0.5 text-xs text-charcoal-400">{product.category}</p>

          <div className="mt-2 flex flex-wrap items-baseline gap-2">
            <span className="text-sm font-semibold text-charcoal-800">
              {formatCurrency(product.price)}
            </span>
            <span className="text-xs text-charcoal-300 line-through">
              {formatCurrency(product.mrp)}
            </span>
          </div>

          <div className="mt-auto pt-3">
            <Button
              fullWidth
              variant="outline"
              size="sm"
              onClick={handleQuickAdd}
              aria-label={`Add ${product.name} to bag`}
            >
              Add to Bag
            </Button>
          </div>
        </div>
      </motion.article>

      <VariantSelector
        product={product}
        open={selecting}
        onClose={() => setSelecting(false)}
        onConfirm={(variant) => onAddToBag(product, variant)}
      />
    </>
  )
}
