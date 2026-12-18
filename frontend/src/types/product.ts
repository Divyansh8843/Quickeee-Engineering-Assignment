export type ProductCategory =
  | 'Women'
  | 'Men'
  | 'Beauty'
  | 'Ethnic'
  | 'Accessories'
  | 'Footwear'

export interface ProductVariant {
  id: string
  label: string
  inStock: boolean
}

export interface Product {
  id: string
  brand: string
  name: string
  description: string
  category: ProductCategory
  price: number
  mrp: number
  image: string
  images?: string[]
  variants: ProductVariant[]
  variantType: string
  tags?: string[]
}

export type SortOption = 'price-asc' | 'price-desc' | 'discount-desc'

export interface ProductFilters {
  search: string
  categories: ProductCategory[]
  minPrice: number | null
  maxPrice: number | null
  sort: SortOption
  /** SALE tab — high-discount or tagged sale items */
  saleOnly: boolean
}
