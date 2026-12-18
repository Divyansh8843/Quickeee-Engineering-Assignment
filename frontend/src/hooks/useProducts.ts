import { useCallback, useEffect, useState } from 'react'
import type { Product, ProductFilters } from '../types/product'
import {
  fetchProducts,
  filterAndSortProducts,
  getCategories,
  getPriceRange,
} from '../services/productService'

const defaultFilters: ProductFilters = {
  search: '',
  categories: [],
  minPrice: null,
  maxPrice: null,
  sort: 'discount-desc',
  saleOnly: false,
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState<ProductFilters>(defaultFilters)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    fetchProducts()
      .then((data) => {
        if (!cancelled) {
          setProducts(data)
          setError(null)
        }
      })
      .catch(() => {
        if (!cancelled) setError('Could not load products. Please try again.')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const filtered = filterAndSortProducts(products, filters)
  const categories = getCategories()
  const priceRange = getPriceRange()

  const updateFilters = useCallback((patch: Partial<ProductFilters>) => {
    setFilters((prev) => ({ ...prev, ...patch }))
  }, [])

  const clearFilters = useCallback(() => {
    setFilters(defaultFilters)
  }, [])

  const hasActiveFilters =
    filters.search.trim() !== '' ||
    filters.categories.length > 0 ||
    filters.minPrice !== null ||
    filters.maxPrice !== null ||
    filters.saleOnly

  return {
    products,
    filtered,
    loading,
    error,
    filters,
    updateFilters,
    clearFilters,
    hasActiveFilters,
    categories,
    priceRange,
  }
}
