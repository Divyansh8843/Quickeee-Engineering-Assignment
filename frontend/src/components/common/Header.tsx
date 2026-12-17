import { useState, type FormEvent } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Heart, MapPin, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useCartStore } from '../../store/cartStore'

const CATEGORY_TABS = ['Sale', 'Women', 'Men', 'Beauty'] as const

export function Header() {
  const itemCount = useCartStore((s) =>
    s.items.reduce((sum, item) => sum + item.quantity, 0),
  )
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState('')
  const hideChrome = location.pathname.startsWith('/success')

  const onSearch = (e: FormEvent) => {
    e.preventDefault()
    const q = query.trim()
    navigate(q ? `/?q=${encodeURIComponent(q)}` : '/')
    setMobileOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-q-line bg-white">
      {/* Promo strip — mirrors quickeee.com first-order vibe */}
      <div className="bg-q-black px-4 py-2 text-center text-xs font-medium text-white sm:text-sm">
        Fashion delivered fast · Try at home · Keep only what fits
      </div>

      <div className="page-shell">
        {/* Top row: location + logo + actions */}
        <div className="flex h-14 items-center justify-between gap-3 sm:h-16">
          <button
            type="button"
            className="flex min-w-0 max-w-[40%] items-center gap-1.5 text-left md:max-w-xs"
            aria-label="Delivery location"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-q-accent">
              <MapPin className="h-4 w-4 text-q-black" strokeWidth={2.25} />
            </span>
            <span className="hidden min-w-0 sm:block">
              <span className="block text-[10px] font-medium uppercase tracking-wide text-q-muted">
                Deliver to
              </span>
              <span className="block truncate text-sm font-semibold text-q-black">
                Select location · 60 mins
              </span>
            </span>
          </button>

          <Link
            to="/"
            className="absolute left-1/2 -translate-x-1/2 sm:static sm:translate-x-0"
            aria-label="Quickeee home"
          >
            <img
              src="https://quickeee.com/images/logo-no-bg.png"
              alt="Quickeee - Fashion. Now."
              className="h-8 w-auto object-contain sm:h-9"
            />
          </Link>

          <div className="flex items-center gap-1 sm:gap-2">
            {!hideChrome && (
              <button
                type="button"
                className="hidden rounded-lg p-2 text-q-ink hover:bg-q-soft md:inline-flex"
                aria-label="Wishlist"
              >
                <Heart className="h-5 w-5" strokeWidth={1.75} />
              </button>
            )}

            <Link
              to="/bag"
              className="relative inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-q-ink hover:bg-q-soft"
              aria-label={`Bag, ${itemCount} items`}
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.75} />
              <span className="hidden text-sm font-medium sm:inline">Bag</span>
              {itemCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-q-black px-1 text-[11px] font-bold text-q-accent">
                  {itemCount > 99 ? '99+' : itemCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              className="rounded-lg p-2 text-q-ink hover:bg-q-soft md:hidden"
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
            {/* Category tabs */}
            <nav
              className="flex items-center justify-center gap-6 border-t border-q-line py-2.5 sm:gap-10"
              aria-label="Catalog"
            >
              {CATEGORY_TABS.map((tab) => (
                <NavLink
                  key={tab}
                  to="/"
                  className={`text-xs font-semibold uppercase tracking-wide sm:text-sm ${
                    tab === 'Sale'
                      ? 'text-q-black'
                      : 'text-q-muted hover:text-q-black'
                  }`}
                >
                  {tab}
                </NavLink>
              ))}
            </nav>

            {/* Search */}
            <form
              onSubmit={onSearch}
              className="border-t border-q-line pb-3 pt-2"
              role="search"
            >
              <label className="relative block">
                <span className="sr-only">Search for brands</span>
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-q-muted"
                  aria-hidden
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search for Brands"
                  className="w-full rounded-lg border border-q-line bg-q-soft py-2.5 pl-10 pr-3 text-sm text-q-ink placeholder:text-q-muted focus:border-q-black focus:bg-white focus:outline-none focus:ring-1 focus:ring-q-black"
                />
              </label>
            </form>
          </>
        )}
      </div>

      {/* Mobile drawer */}
      {mobileOpen && !hideChrome && (
        <div className="border-t border-q-line bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            <Link
              to="/"
              className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-q-soft"
              onClick={() => setMobileOpen(false)}
            >
              Shop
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
    </header>
  )
}
