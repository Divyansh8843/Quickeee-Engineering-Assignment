import { useState } from 'react'
import { Heart } from 'lucide-react'
import { motion } from 'motion/react'
import { toast } from 'sonner'
import type { Product, ProductVariant } from '../../types/product'
import { formatCurrency, discountPercent } from '../../utils/formatCurrency'
import { FALLBACK_IMAGE } from '../../services/productService'
import { useWishlistStore } from '../../store/wishlistStore'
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
  const wished = useWishlistStore((s) => s.ids.includes(product.id))
  const toggleWish = useWishlistStore((s) => s.toggle)

  const handleQuickAdd = () => {
    const inStock = product.variants.filter((v) => v.inStock)
    if (inStock.length === 1) {
      onAddToBag(product, inStock[0])
      return
    }
    setSelecting(true)
  }

  const handleWish = () => {
    toggleWish(product)
    toast.success(
      wished ? 'Removed from wishlist' : 'Saved to wishlist',
    )
  }

  return (
    <>
      <motion.article
        className="group flex flex-col overflow-hidden rounded-xl border border-q-line bg-white"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: Math.min(index * 0.04, 0.3), duration: 0.35 }}
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-q-soft">
          <img
            src={imgError ? FALLBACK_IMAGE : product.image}
            alt={`${product.brand} ${product.name}`}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            loading="lazy"
            onError={() => setImgError(true)}
          />
          {discount > 0 && (
            <span className="absolute left-2 top-2 rounded bg-q-black px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-q-accent">
              {discount}% off
            </span>
          )}
          <button
            type="button"
            onClick={handleWish}
            className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-q-ink shadow-soft transition hover:scale-105"
            aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
            aria-pressed={wished}
          >
            <Heart
              className={['h-4 w-4', wished ? 'fill-q-sale text-q-sale' : ''].join(' ')}
              strokeWidth={1.75}
            />
          </button>
          <span className="absolute bottom-2 left-2 rounded bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-q-black shadow-soft">
            Try &amp; Buy
          </span>
        </div>

        <div className="flex flex-1 flex-col p-3">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-q-muted">
            {product.brand}
          </p>
          <h3 className="mt-1 line-clamp-2 text-sm font-medium text-q-black">
            {product.name}
          </h3>

          <div className="mt-2 flex flex-wrap items-baseline gap-1.5">
            <span className="text-sm font-bold text-q-black">
              {formatCurrency(product.price)}
            </span>
            <span className="text-xs text-q-muted line-through">
              {formatCurrency(product.mrp)}
            </span>
            {discount > 0 && (
              <span className="text-xs font-semibold text-q-sale">
                {discount}% off
              </span>
            )}
          </div>

          <div className="mt-auto pt-3">
            <Button
              fullWidth
              variant="outline"
              size="sm"
              onClick={handleQuickAdd}
              aria-label={`Add ${product.name} to bag`}
              className="border-q-black font-semibold"
            >
              Add to Cart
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
