import type { Product, ProductVariant } from '../../types/product'
import { ProductCard } from './ProductCard'
import { ProductSkeleton } from '../common/Loader'
import { EmptyState } from '../common/EmptyState'
import { PackageSearch } from 'lucide-react'

interface ProductGridProps {
  products: Product[]
  loading: boolean
  onAddToBag: (product: Product, variant: ProductVariant) => void
  onClearFilters?: () => void
  hasFilters?: boolean
}

export function ProductGrid({
  products,
  loading,
  onAddToBag,
  onClearFilters,
  hasFilters,
}: ProductGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <ProductSkeleton key={i} />
        ))}
      </div>
    )
  }

  if (products.length === 0) {
    return (
      <EmptyState
        icon={<PackageSearch className="h-7 w-7" />}
        title="No products found"
        description={
          hasFilters
            ? 'Try adjusting your search or filters.'
            : 'Check back soon for new arrivals.'
        }
        actionLabel={hasFilters ? 'Clear filters' : undefined}
        onAction={hasFilters ? onClearFilters : undefined}
      />
    )
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToBag={onAddToBag}
          index={index}
        />
      ))}
    </div>
  )
}
