import { Link, NavLink, useLocation } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import { useCartStore } from '../../store/cartStore'

export function Header() {
  const itemCount = useCartStore((s) =>
    s.items.reduce((sum, item) => sum + item.quantity, 0),
  )
  const location = useLocation()
  const hideNav = location.pathname.startsWith('/success')

  return (
    <header className="sticky top-0 z-40 border-b border-cream-200/80 bg-cream-50/90 backdrop-blur-md">
      <div className="page-shell flex h-16 items-center justify-between gap-4 sm:h-[4.25rem]">
        <Link
          to="/"
          className="group flex flex-col leading-none"
          aria-label="NOVA MARKET home"
        >
          <span className="font-display text-xl tracking-tight text-charcoal-800 sm:text-2xl">
            NOVA
          </span>
          <span className="label-caps text-[10px] text-coral-500 transition-colors group-hover:text-coral-600">
            Market
          </span>
        </Link>

        {!hideNav && (
          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `text-sm transition-colors ${
                  isActive
                    ? 'text-charcoal-800'
                    : 'text-charcoal-400 hover:text-charcoal-700'
                }`
              }
            >
              Shop
            </NavLink>
            <NavLink
              to="/bag"
              className={({ isActive }) =>
                `text-sm transition-colors ${
                  isActive
                    ? 'text-charcoal-800'
                    : 'text-charcoal-400 hover:text-charcoal-700'
                }`
              }
            >
              Bag
            </NavLink>
          </nav>
        )}

        <Link
          to="/bag"
          className="relative flex items-center gap-2 rounded-soft px-2 py-2 text-charcoal-700 transition-colors hover:bg-cream-200"
          aria-label={`Shopping bag, ${itemCount} items`}
        >
          <ShoppingBag className="h-5 w-5" strokeWidth={1.75} />
          <span className="hidden text-sm sm:inline">Bag</span>
          {itemCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-coral-500 px-1 text-[11px] font-semibold text-white">
              {itemCount > 99 ? '99+' : itemCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  )
}
