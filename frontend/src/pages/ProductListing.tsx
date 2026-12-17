import { toast } from 'sonner'
import { useProducts } from '../hooks/useProducts'
import { useCartStore } from '../store/cartStore'
import { ProductFilters } from '../components/products/ProductFilters'
import { ProductGrid } from '../components/products/ProductGrid'
import type { Product, ProductVariant } from '../types/product'

export function ProductListing() {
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

  const handleAddToBag = (product: Product, variant: ProductVariant) => {
    addItem(product, variant)
    toast.success(`${product.name} (${variant.label}) added to bag`)
  }

  return (
    <div className="page-shell py-8 sm:py-10">
      <header className="mb-8 max-w-2xl">
        <p className="label-caps text-coral-500">NOVA MARKET</p>
        <h1 className="mt-2 font-display text-display-md text-charcoal-800 sm:text-display-lg">
          Objects for a slower, considered life
        </h1>
        <p className="mt-3 text-charcoal-400">
          Apparel, home and wellness pieces curated for everyday ritual — crafted
          with care, priced in rupees, shipped across India.
        </p>
      </header>

      <div className="mb-8 rounded-soft border border-cream-200 bg-white/70 p-4 sm:p-5">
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
        <p className="mb-6 text-sm text-coral-600" role="alert">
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
  )
}
