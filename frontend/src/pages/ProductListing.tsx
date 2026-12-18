import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useProducts } from '../hooks/useProducts'
import { useCartStore } from '../store/cartStore'
import { ProductFilters } from '../components/products/ProductFilters'
import { ProductGrid } from '../components/products/ProductGrid'
import { CategoryStrip } from '../components/products/CategoryStrip'
import { Hero } from '../components/common/Hero'
import type { Product, ProductCategory, ProductVariant } from '../types/product'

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

  const handleCategory = (category: ProductCategory) => {
    const already = filters.categories.includes(category)
    updateFilters({
      categories: already ? [] : [category],
    })
    document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="bg-white">
      <Hero />
      <CategoryStrip active={filters.categories} onSelect={handleCategory} />

      <div id="catalogue" className="border-t border-q-line bg-[#FAFAFA]">
        <div className="page-shell py-8 sm:py-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="label-caps">Trending</p>
              <h2 className="mt-1 font-display text-xl font-semibold uppercase tracking-wide text-q-black sm:text-2xl">
                Trending near you
              </h2>
            </div>
            <p className="text-sm text-q-muted">
              Delivery in ~60 mins · Try at home
            </p>
          </div>

          <div className="mb-8 rounded-2xl border border-q-line bg-white p-4 shadow-soft sm:p-5">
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
    </div>
  )
}
