import productsData from '../data/products.json'
import type { Product, ProductFilters, SortOption } from '../types/product'
import { discountPercent } from '../utils/formatCurrency'

const products = productsData as Product[]

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80'

export async function fetchProducts(delayMs = 600): Promise<Product[]> {
  await sleep(delayMs)
  return products.map((p) => ({
    ...p,
    image: p.image || FALLBACK_IMAGE,
  }))
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getCategories(): Product['category'][] {
  return [...new Set(products.map((p) => p.category))]
}

export function getPriceRange(): { min: number; max: number } {
  const prices = products.map((p) => p.price)
  return { min: Math.min(...prices), max: Math.max(...prices) }
}

export function filterAndSortProducts(
  list: Product[],
  filters: ProductFilters,
): Product[] {
  let result = [...list]

  const query = filters.search.trim().toLowerCase()
  if (query) {
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.tags?.some((t) => t.toLowerCase().includes(query)),
    )
  }

  if (filters.categories.length > 0) {
    result = result.filter((p) => filters.categories.includes(p.category))
  }

  if (filters.saleOnly) {
    result = result.filter(
      (p) =>
        discountPercent(p.price, p.mrp) >= 40 ||
        p.tags?.some((t) => t.toLowerCase() === 'sale'),
    )
  }

  if (filters.minPrice !== null) {
    result = result.filter((p) => p.price >= filters.minPrice!)
  }

  if (filters.maxPrice !== null) {
    result = result.filter((p) => p.price <= filters.maxPrice!)
  }

  result = sortProducts(result, filters.sort)
  return result
}

function sortProducts(list: Product[], sort: SortOption): Product[] {
  const sorted = [...list]
  switch (sort) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'discount-desc':
      return sorted.sort(
        (a, b) =>
          discountPercent(b.price, b.mrp) - discountPercent(a.price, a.mrp),
      )
    default:
      return sorted
  }
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export { FALLBACK_IMAGE }
