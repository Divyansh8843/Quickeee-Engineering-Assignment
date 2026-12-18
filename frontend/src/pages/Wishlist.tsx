import { useMemo } from 'react'
import { Heart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useWishlistStore } from '../store/wishlistStore'
import { useCartStore } from '../store/cartStore'
import { getProductById } from '../services/productService'
import { ProductGrid } from '../components/products/ProductGrid'
import { EmptyState } from '../components/common/EmptyState'
import type { Product, ProductVariant } from '../types/product'

export function Wishlist() {
  const navigate = useNavigate()
  const ids = useWishlistStore((s) => s.ids)
  const remove = useWishlistStore((s) => s.remove)
  const addItem = useCartStore((s) => s.addItem)

  const products = useMemo(
    () =>
      ids
        .map((id) => getProductById(id))
        .filter((p): p is Product => Boolean(p)),
    [ids],
  )

  const handleAddToBag = (product: Product, variant: ProductVariant) => {
    addItem(product, variant)
    toast.success(`${product.name} (${variant.label}) added to bag`)
  }

  if (products.length === 0) {
    return (
      <div className="page-shell py-8">
        <EmptyState
          icon={<Heart className="h-7 w-7" />}
          title="Your wishlist is empty"
          description="Tap the heart on any product to save it here."
          actionLabel="Continue shopping"
          onAction={() => navigate('/')}
        />
      </div>
    )
  }

  return (
    <div className="border-t border-q-line bg-[#FAFAFA]">
      <div className="page-shell py-8 sm:py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="label-caps">Saved</p>
            <h1 className="mt-1 font-display text-xl font-semibold uppercase tracking-wide text-q-black sm:text-2xl">
              Wishlist
            </h1>
          </div>
          <p className="text-sm text-q-muted">
            {products.length} item{products.length === 1 ? '' : 's'}
          </p>
        </div>

        <ProductGrid
          products={products}
          loading={false}
          onAddToBag={handleAddToBag}
          onClearFilters={() => {
            products.forEach((p) => remove(p.id))
          }}
          hasFilters={false}
        />
      </div>
    </div>
  )
}
