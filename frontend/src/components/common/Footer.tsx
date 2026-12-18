import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="mt-auto bg-q-black text-white">
      <div className="page-shell py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <img
              src="https://quickeee.com/images/logo-no-bg.png"
              alt="Quickeee"
              className="h-9 w-auto brightness-0 invert"
            />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">
              Fashion delivered in minutes. Shop the brands you love, try at
              home, and keep only what fits.
            </p>
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-q-accent">
                Get the app
              </p>
              <p className="mt-2 text-sm text-white/65">
                Scan on{' '}
                <a
                  href="https://quickeee.com/"
                  className="font-medium text-white underline-offset-2 hover:underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  quickeee.com
                </a>{' '}
                for Google Play &amp; App Store.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded-lg border border-white/20 px-3 py-1.5 text-xs font-medium text-white/80">
                  Google Play
                </span>
                <span className="rounded-lg border border-white/20 px-3 py-1.5 text-xs font-medium text-white/80">
                  App Store
                </span>
              </div>
            </div>
          </div>

          <FooterCol title="Shop">
            <FooterLink to="/?tab=sale">Sale</FooterLink>
            <FooterLink to="/?tab=women">Women</FooterLink>
            <FooterLink to="/?tab=men">Men</FooterLink>
            <FooterLink to="/?tab=beauty">Beauty</FooterLink>
            <FooterLink to="/coupons">Coupons</FooterLink>
          </FooterCol>

          <FooterCol title="Help">
            <span className="text-sm text-white/55">Track your order</span>
            <span className="text-sm text-white/55">Returns &amp; refunds</span>
            <span className="text-sm text-white/55">Shipping</span>
            <span className="text-sm text-white/55">Contact us</span>
          </FooterCol>

          <FooterCol title="Company">
            <a
              href="https://quickeee.com/"
              className="text-sm text-white/55 hover:text-white"
              target="_blank"
              rel="noreferrer"
            >
              About Quickeee
            </a>
            <span className="text-sm text-white/55">Help &amp; support</span>
            <span className="text-sm text-white/55">Legal &amp; grievance</span>
            <FooterLink to="/wishlist">Wishlist</FooterLink>
            <FooterLink to="/bag">My bag</FooterLink>
          </FooterCol>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-white/50">
              © {new Date().getFullYear()} Quickeee. All rights reserved.
            </p>
            <p className="mt-1 text-sm font-medium text-q-accent">
              Made with ❤️ by Divyansh Agrawal
            </p>
          </div>
          <ul className="flex flex-wrap gap-2" aria-label="Accepted payments">
            {['Visa', 'Mastercard', 'RuPay', 'UPI'].map((label) => (
              <li
                key={label}
                className="rounded-md border border-white/20 bg-white/5 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white/80"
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
      <h3 className="text-sm font-semibold text-white">{title}</h3>
      <div className="mt-3 flex flex-col gap-2.5">{children}</div>
    </div>
  )
}

function FooterLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="text-sm text-white/55 hover:text-white">
      {children}
    </Link>
  )
}
