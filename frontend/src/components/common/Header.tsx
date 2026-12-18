import { useEffect, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Heart, MapPin, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { toast } from 'sonner'
import { useCartStore } from '../../store/cartStore'
import { useWishlistStore } from '../../store/wishlistStore'
import {
  DELIVERY_LOCATIONS,
  useLocationStore,
} from '../../store/locationStore'
import { Modal } from './Modal'
import { Button } from './Button'

const CATEGORY_TABS = [
  { id: 'sale', label: 'Sale', accent: true },
  { id: 'women', label: 'Women' },
  { id: 'men', label: 'Men' },
  { id: 'beauty', label: 'Beauty' },
] as const

export type CatalogTab = (typeof CATEGORY_TABS)[number]['id']

export function Header() {
  const itemCount = useCartStore((s) =>
    s.items.reduce((sum, item) => sum + item.quantity, 0),
  )
  const wishlistCount = useWishlistStore((s) => s.ids.length)
  const deliveryLocation = useLocationStore((s) => s.location)
  const setDeliveryLocation = useLocationStore((s) => s.setLocation)

  const location = useLocation()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState(() => params.get('q') ?? '')
  const [locationOpen, setLocationOpen] = useState(false)
  const hideChrome = location.pathname.startsWith('/success')

  const activeTab = (
    params.get('tab') ??
    (location.pathname === '/' && !params.get('q') ? 'sale' : '')
  ).toLowerCase()

  useEffect(() => {
    setQuery(params.get('q') ?? '')
  }, [params])

  const goCatalog = (tab: CatalogTab) => {
    const next = new URLSearchParams()
    next.set('tab', tab)
    navigate(`/?${next.toString()}`)
    setMobileOpen(false)
    requestAnimationFrame(() => {
      document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' })
    })
  }

  const onSearch = (e: FormEvent) => {
    e.preventDefault()
    const q = query.trim()
    const next = new URLSearchParams()
    if (q) next.set('q', q)
    else next.set('tab', 'sale')
    navigate(q ? `/?${next.toString()}` : '/?tab=sale')
    setMobileOpen(false)
    requestAnimationFrame(() => {
      document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' })
    })
  }

  const pickLocation = (city: string) => {
    setDeliveryLocation(city)
    setLocationOpen(false)
    toast.success(`Delivering to ${city} · ~60 mins`)
  }

  return (
    <header className="sticky top-0 z-40 bg-white shadow-soft">
      <div className="page-shell">
        <div className="relative flex h-14 items-center justify-between gap-3 sm:h-[60px]">
          <button
            type="button"
            className="flex min-w-0 max-w-[42%] items-center gap-2 text-left"
            aria-label="Select delivery location"
            onClick={() => setLocationOpen(true)}
          >
            <span className="flex h-[42px] w-[42px] shrink-0 flex-col items-center justify-center rounded-[10px] bg-q-accent sm:h-[52px] sm:w-[52px]">
              <MapPin
                className="h-4 w-4 text-q-black sm:h-5 sm:w-5"
                strokeWidth={2.25}
              />
            </span>
            <span className="hidden min-w-0 sm:block">
              <span className="block text-[10px] font-medium text-q-muted">
                Deliver to
              </span>
              <span className="block truncate text-sm font-semibold text-q-black">
                {deliveryLocation ?? 'Select location'}
              </span>
              <span className="block text-[11px] font-medium text-q-muted">
                Delivery in 60 mins
              </span>
            </span>
          </button>

          <Link
            to="/?tab=sale"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            aria-label="Quickeee home"
          >
            <img
              src="https://quickeee.com/images/logo-no-bg.png"
              alt="Quickeee - Fashion. Now."
              className="h-8 w-auto object-contain sm:h-9"
            />
          </Link>

          <div className="flex items-center gap-0.5 sm:gap-1">
            {!hideChrome && (
              <Link
                to="/wishlist"
                className="relative inline-flex rounded-lg p-2.5 text-q-ink hover:bg-q-soft"
                aria-label={`Wishlist, ${wishlistCount} items`}
              >
                <Heart
                  className={[
                    'h-5 w-5',
                    wishlistCount > 0 ? 'fill-q-sale text-q-sale' : '',
                  ].join(' ')}
                  strokeWidth={1.75}
                />
                {wishlistCount > 0 && (
                  <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-q-black px-1 text-[9px] font-bold text-q-accent">
                    {wishlistCount > 99 ? '99+' : wishlistCount}
                  </span>
                )}
              </Link>
            )}

            <Link
              to="/bag"
              className="relative inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-q-ink hover:bg-q-soft"
              aria-label={`Bag, ${itemCount} items`}
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.75} />
              <span className="hidden text-sm font-medium sm:inline">Bag</span>
              {itemCount > 0 && (
                <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-q-black px-1 text-[10px] font-bold text-q-accent">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              className="rounded-lg p-2.5 text-q-ink hover:bg-q-soft md:hidden"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {!hideChrome && (
          <>
            <nav
              className="flex items-center justify-center gap-7 border-t border-q-line py-2.5 sm:gap-12"
              aria-label="Catalog"
              role="tablist"
            >
              {CATEGORY_TABS.map((tab) => {
                const selected = activeTab === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => goCatalog(tab.id)}
                    className={[
                      'text-xs font-bold uppercase tracking-[0.08em] sm:text-sm',
                      selected ? 'text-q-black' : 'text-[#666666] hover:text-q-black',
                      'accent' in tab && tab.accent && selected
                        ? 'underline decoration-q-accent decoration-2 underline-offset-8'
                        : '',
                    ].join(' ')}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </nav>

            <form
              onSubmit={onSearch}
              className="border-t border-q-line pb-3 pt-2.5"
              role="search"
            >
              <label className="relative block">
                <span className="sr-only">Search for Brands</span>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-q-muted"
                  aria-hidden
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for Brands"
                  className="w-full rounded-xl border-0 bg-[#F0F0F0] py-3 pl-11 pr-4 text-sm text-q-ink placeholder:text-q-muted focus:bg-white focus:outline-none focus:ring-2 focus:ring-q-black"
                />
              </label>
            </form>
          </>
        )}
      </div>

      {mobileOpen && !hideChrome && (
        <div className="border-t border-q-line bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className="rounded-lg px-3 py-2.5 text-left text-sm font-medium uppercase hover:bg-q-soft"
                onClick={() => goCatalog(tab.id)}
              >
                {tab.label}
              </button>
            ))}
            <Link
              to="/wishlist"
              className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-q-soft"
              onClick={() => setMobileOpen(false)}
            >
              Wishlist
            </Link>
            <Link
              to="/bag"
              className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-q-soft"
              onClick={() => setMobileOpen(false)}
            >
              Bag
            </Link>
            <Link
              to="/coupons"
              className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-q-soft"
              onClick={() => setMobileOpen(false)}
            >
              Coupons
            </Link>
          </nav>
        </div>
      )}

      <Modal
        open={locationOpen}
        onClose={() => setLocationOpen(false)}
        title="Select your location"
        size="sm"
      >
        <p className="mb-4 text-sm text-q-muted">
          For an exact delivery time, set your location. Fashion delivered in 60
          mins.
        </p>
        <ul className="space-y-2">
          {DELIVERY_LOCATIONS.map((city) => (
            <li key={city}>
              <button
                type="button"
                onClick={() => pickLocation(city)}
                className={[
                  'flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-semibold transition',
                  deliveryLocation === city
                    ? 'border-q-black bg-q-soft'
                    : 'border-q-line hover:border-q-black',
                ].join(' ')}
              >
                {city}
                {deliveryLocation === city && (
                  <span className="text-[10px] font-bold uppercase tracking-wide text-q-muted">
                    Selected
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-4">
          <Button
            fullWidth
            variant="outline"
            onClick={() => setLocationOpen(false)}
          >
            Close
          </Button>
        </div>
      </Modal>
    </header>
  )
}
