import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="mt-auto border-t border-q-line bg-q-soft">
      <div className="page-shell py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <img
              src="https://quickeee.com/images/logo-no-bg.png"
              alt="Quickeee"
              className="h-8 w-auto"
            />
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-q-muted">
              Fashion delivered in minutes. Shop the brands you love, try at
              home, and keep only what fits.
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-q-black">
              Get the app
            </p>
            <p className="mt-1 text-sm text-q-muted">
              Scan on{' '}
              <a
                href="https://quickeee.com/"
                className="font-medium text-q-black underline-offset-2 hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                quickeee.com
              </a>{' '}
              for Google Play &amp; App Store.
            </p>
          </div>

          <FooterCol title="Shop">
            <FooterLink to="/">All categories</FooterLink>
            <FooterLink to="/">Search</FooterLink>
            <FooterLink to="/coupons">Coupons</FooterLink>
          </FooterCol>

          <FooterCol title="Help">
            <span className="text-sm text-q-muted">Track your order</span>
            <span className="text-sm text-q-muted">Returns &amp; refunds</span>
            <span className="text-sm text-q-muted">Shipping</span>
            <span className="text-sm text-q-muted">Contact us</span>
          </FooterCol>

          <FooterCol title="Account">
            <FooterLink to="/bag">Bag</FooterLink>
            <span className="text-sm text-q-muted">My orders</span>
            <span className="text-sm text-q-muted">Wishlist</span>
          </FooterCol>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-q-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-q-muted">
              © {new Date().getFullYear()} Quickeee. All rights reserved.
            </p>
            <p className="mt-1 text-sm font-medium text-q-black">
              Made with ❤️ by Divyansh Agrawal
            </p>
          </div>
          <ul className="flex flex-wrap gap-2" aria-label="Accepted payments">
            {['Visa', 'Mastercard', 'RuPay', 'UPI'].map((label) => (
              <li
                key={label}
                className="rounded-md border border-q-line bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-q-ink"
              >
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-q-black">{title}</h3>
      <div className="mt-3 flex flex-col gap-2">{children}</div>
    </div>
  )
}

function FooterLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="text-sm text-q-muted hover:text-q-black">
      {children}
    </Link>
  )
}
