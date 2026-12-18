import { useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useProducts } from '../hooks/useProducts'
import { useCartStore } from '../store/cartStore'
import { ProductFilters } from '../components/products/ProductFilters'
import { ProductGrid } from '../components/products/ProductGrid'
import { CategoryStrip } from '../components/products/CategoryStrip'
import { Hero } from '../components/common/Hero'
import type { Product, ProductCategory, ProductVariant } from '../types/product'

const TAB_TO_CATEGORY: Record<string, ProductCategory> = {
  women: 'Women',
  men: 'Men',
  beauty: 'Beauty',
}

function categoryToTab(category: ProductCategory): string | null {
  if (category === 'Women') return 'women'
  if (category === 'Men') return 'men'
  if (category === 'Beauty') return 'beauty'
  return null
}

export function ProductListing() {
  const [params] = useSearchParams()
  const navigate = useNavigate()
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
    const q = params.get('q')?.trim() ?? ''
    const tab = (params.get('tab') ?? '').toLowerCase()
    const categoryParam = params.get('category') as ProductCategory | null

    if (q) {
      updateFilters({ search: q, categories: [], saleOnly: false })
      return
    }

    if (categoryParam) {
      updateFilters({
        search: '',
        categories: [categoryParam],
        saleOnly: false,
      })
      return
    }

    if (tab === 'sale' || (!tab && !categoryParam)) {
      updateFilters({
        search: '',
        categories: [],
        saleOnly: true,
        sort: 'discount-desc',
      })
      return
    }

    const category = TAB_TO_CATEGORY[tab]
    if (category) {
      updateFilters({ search: '', categories: [category], saleOnly: false })
      return
    }

    updateFilters({ search: '', categories: [], saleOnly: false })
  }, [params, updateFilters])

  const handleAddToBag = (product: Product, variant: ProductVariant) => {
    addItem(product, variant)
    toast.success(`${product.name} (${variant.label}) added to bag`)
  }

  const handleCategory = (category: ProductCategory) => {
    const tab = categoryToTab(category)
    if (tab) {
      navigate(`/?tab=${tab}`)
    } else {
      navigate(`/?category=${encodeURIComponent(category)}`)
    }
    requestAnimationFrame(() => {
      document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' })
    })
  }

  const handleClear = () => {
    clearFilters()
    navigate('/?tab=sale')
  }

  const onFilterChange = (patch: Partial<typeof filters>) => {
    updateFilters(patch)
    if (patch.categories) {
      if (patch.categories.length === 1) {
        const tab = categoryToTab(patch.categories[0])
        if (tab) navigate(`/?tab=${tab}`)
      } else if (patch.categories.length === 0) {
        navigate('/?tab=sale')
      }
    }
    if (patch.search !== undefined) {
      const q = patch.search.trim()
      navigate(q ? `/?q=${encodeURIComponent(q)}` : '/?tab=sale')
    }
  }

  return (
    <div className="bg-white">
      <Hero />
      <CategoryStrip active={filters.categories} onSelect={handleCategory} />

      <div id="catalogue" className="border-t border-q-line bg-[#FAFAFA]">
        <div className="page-shell py-8 sm:py-10">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="label-caps">
                {filters.saleOnly
                  ? 'Sale'
                  : filters.categories[0] ?? 'Trending'}
              </p>
              <h2 className="mt-1 font-display text-xl font-semibold uppercase tracking-wide text-q-black sm:text-2xl">
                {filters.search
                  ? `Results for "${filters.search}"`
                  : filters.saleOnly
                    ? 'Up to 60-80% off'
                    : filters.categories[0]
                      ? `Shop ${filters.categories[0]}`
                      : 'Trending near you'}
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
              onChange={onFilterChange}
              onClear={handleClear}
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
            onClearFilters={handleClear}
            hasFilters={hasActiveFilters}
          />
        </div>
      </div>
    </div>
  )
}
