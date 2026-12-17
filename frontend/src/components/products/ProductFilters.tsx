import { Search, X } from 'lucide-react'
import type { ProductCategory, ProductFilters as Filters, SortOption } from '../../types/product'
import { formatCurrency } from '../../utils/formatCurrency'

interface ProductFiltersProps {
  filters: Filters
  categories: ProductCategory[]
  priceRange: { min: number; max: number }
  onChange: (patch: Partial<Filters>) => void
  onClear: () => void
  hasActiveFilters: boolean
  resultCount: number
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'discount-desc', label: 'Highest discount' },
  { value: 'price-asc', label: 'Price: low to high' },
  { value: 'price-desc', label: 'Price: high to low' },
]

export function ProductFilters({
  filters,
  categories,
  priceRange,
  onChange,
  onClear,
  hasActiveFilters,
  resultCount,
}: ProductFiltersProps) {
  const toggleCategory = (category: ProductCategory) => {
    const next = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category]
    onChange({ categories: next })
  }

  return (
    <div className="space-y-5">
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-300"
          aria-hidden
        />
        <input
          type="search"
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value })}
          placeholder="Search products, brands…"
          className="input-field pl-10"
          aria-label="Search products"
        />
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="label-caps mb-2">Category</p>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const active = filters.categories.includes(category)
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => toggleCategory(category)}
                  aria-pressed={active}
                  className={[
                    'rounded-soft border px-3 py-1.5 text-xs transition-colors',
                    active
                      ? 'border-charcoal-700 bg-charcoal-700 text-cream-50'
                      : 'border-cream-300 bg-white text-charcoal-600 hover:border-charcoal-400',
                  ].join(' ')}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-end gap-3">
          <label className="block">
            <span className="label-caps mb-2 block">Sort</span>
            <select
              value={filters.sort}
              onChange={(e) => onChange({ sort: e.target.value as SortOption })}
              className="input-field min-w-[10.5rem] py-2"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="label-caps mb-2 block">Max price</span>
            <select
              value={filters.maxPrice ?? ''}
              onChange={(e) =>
                onChange({
                  maxPrice: e.target.value ? Number(e.target.value) : null,
                })
              }
              className="input-field min-w-[9rem] py-2"
            >
              <option value="">Any</option>
              <option value="999">Under {formatCurrency(999)}</option>
              <option value="1999">Under {formatCurrency(1999)}</option>
              <option value="2999">Under {formatCurrency(2999)}</option>
              <option value={priceRange.max}>
                Up to {formatCurrency(priceRange.max)}
              </option>
            </select>
          </label>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-charcoal-400">
          {resultCount} {resultCount === 1 ? 'piece' : 'pieces'}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center gap-1 text-sm text-coral-600 hover:text-coral-700"
          >
            <X className="h-3.5 w-3.5" />
            Clear filters
          </button>
        )}
      </div>
    </div>
  )
}
