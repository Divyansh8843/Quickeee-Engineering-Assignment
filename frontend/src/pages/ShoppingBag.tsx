import { Link, useNavigate } from 'react-router-dom'
import { ShoppingBag as BagIcon, Tag, X } from 'lucide-react'
import { toast } from 'sonner'
import { useCartStore } from '../store/cartStore'
import { useCouponStore } from '../store/couponStore'
import { usePriceSummary } from '../hooks/usePriceSummary'
import { BagItem } from '../components/bag/BagItem'
import { PriceBreakdown } from '../components/bag/PriceBreakdown'
import { EmptyState } from '../components/common/EmptyState'
import { Button } from '../components/common/Button'
import type { Product, ProductVariant } from '../types/product'

export function ShoppingBag() {
  const navigate = useNavigate()
  const { items, summary, coupon, appliedCode } = usePriceSummary()
  const updateQuantity = useCartStore((s) => s.updateQuantity)
  const removeItem = useCartStore((s) => s.removeItem)
  const updateVariant = useCartStore((s) => s.updateVariant)
  const removeCoupon = useCouponStore((s) => s.removeCoupon)

  const handleRemove = (id: string) => {
    removeItem(id)
    toast('Item removed from bag')
  }

  const handleVariantChange = (
    itemId: string,
    product: Product,
    variant: ProductVariant,
  ) => {
    updateVariant(itemId, product, variant)
    toast.success(`Updated to ${variant.label}`)
  }

  if (summary.isEmpty) {
    return (
      <div className="page-shell py-8">
        <EmptyState
          icon={<BagIcon className="h-7 w-7" />}
          title="Your bag is empty"
          description="Discover thoughtfully made pieces and fill your bag."
          actionLabel="Continue shopping"
          onAction={() => navigate('/')}
        />
      </div>
    )
  }

  return (
    <div className="page-shell py-8 sm:py-10">
      <header className="mb-8">
        <h1 className="font-display text-display-sm text-charcoal-800 sm:text-display-md">
          Shopping bag
        </h1>
        <p className="mt-1 text-sm text-charcoal-400">
          {summary.itemCount} {summary.itemCount === 1 ? 'item' : 'items'}
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
        <section className="rounded-soft border border-cream-200 bg-white px-4 sm:px-5">
          {items.map((item) => (
            <BagItem
              key={item.id}
              item={item}
              onQuantityChange={updateQuantity}
              onRemove={handleRemove}
              onVariantChange={handleVariantChange}
            />
          ))}
        </section>

        <aside className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-soft border border-cream-200 bg-white p-4">
            {appliedCode && coupon ? (
              <div className="flex items-start justify-between gap-3">
                <div className="flex gap-2">
                  <Tag className="mt-0.5 h-4 w-4 text-sage-600" aria-hidden />
                  <div>
                    <p className="text-sm font-medium text-charcoal-800">
                      {appliedCode} applied
                    </p>
                    <p className="text-xs text-charcoal-400">{coupon.title}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    removeCoupon()
                    toast('Coupon removed')
                  }}
                  className="rounded p-1 text-charcoal-300 hover:text-coral-600"
                  aria-label="Remove coupon"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <Link
                to="/coupons"
                className="flex items-center gap-2 text-sm font-medium text-coral-600 hover:text-coral-700"
              >
                <Tag className="h-4 w-4" />
                Apply a coupon
              </Link>
            )}
            {appliedCode && (
              <Link
                to="/coupons"
                className="mt-3 block text-xs text-charcoal-400 hover:text-charcoal-600"
              >
                Change coupon
              </Link>
            )}
          </div>

          <PriceBreakdown summary={summary} couponCode={appliedCode} />

          <Button fullWidth size="lg" onClick={() => navigate('/checkout')}>
            Proceed to checkout
          </Button>
          <Button
            fullWidth
            variant="ghost"
            onClick={() => navigate('/')}
          >
            Continue shopping
          </Button>
        </aside>
      </div>
    </div>
  )
}
