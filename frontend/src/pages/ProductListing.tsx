import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useProducts } from '../hooks/useProducts'
import { useCartStore } from '../store/cartStore'
import { ProductFilters } from '../components/products/ProductFilters'
import { ProductGrid } from '../components/products/ProductGrid'
import { Hero } from '../components/common/Hero'
import type { Product, ProductVariant } from '../types/product'

export function ProductListing() {
  const [params] = useSearchParams()
  const {
    filtered,
    loading,
    error,
    filters,
    updateFilters,
    clearFilters,
    hasActiveFilters,
    categories,
    priceRange,
  } = useProducts()

  const addItem = useCartStore((s) => s.addItem)

  useEffect(() => {
    const q = params.get('q')
    if (q) updateFilters({ search: q })
  }, [params, updateFilters])

  const handleAddToBag = (product: Product, variant: ProductVariant) => {
    addItem(product, variant)
    toast.success(`${product.name} (${variant.label}) added to bag`)
  }

  return (
    <div>
      <Hero />

      <div id="catalogue" className="page-shell py-8 sm:py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="label-caps">Shop by category</p>
            <h2 className="mt-1 font-display text-xl font-semibold text-q-black sm:text-2xl">
              Trending near you
            </h2>
          </div>
          <p className="text-sm text-q-muted">
            Delivery in ~60 mins · curated fashion picks
          </p>
        </div>

        <div className="mb-8 rounded-xl border border-q-line bg-white p-4 shadow-soft sm:p-5">
          <ProductFilters
            filters={filters}
            categories={categories}
            priceRange={priceRange}
            onChange={updateFilters}
            onClear={clearFilters}
            hasActiveFilters={hasActiveFilters}
            resultCount={filtered.length}
          />
        </div>

        {error && (
          <p className="mb-6 text-sm text-q-sale" role="alert">
            {error}
          </p>
        )}

        <ProductGrid
          products={filtered}
          loading={loading}
          onAddToBag={handleAddToBag}
          onClearFilters={clearFilters}
          hasFilters={hasActiveFilters}
        />
      </div>
    </div>
  )
}
