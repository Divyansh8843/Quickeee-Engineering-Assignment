import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Header } from '../components/common/Header'
import { Footer } from '../components/common/Footer'
import { ProductListing } from '../pages/ProductListing'
import { ShoppingBag } from '../pages/ShoppingBag'
import { Coupons } from '../pages/Coupons'
import { Checkout } from '../pages/Checkout'
import { PaymentSuccess } from '../pages/PaymentSuccess'
import { Wishlist } from '../pages/Wishlist'

export function AppRouter() {
  return (
    <BrowserRouter>
      <div className="flex min-h-dvh flex-col">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<ProductListing />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/bag" element={<ShoppingBag />} />
            <Route path="/coupons" element={<Coupons />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/success/:orderId" element={<PaymentSuccess />} />
            <Route path="*" element={<Navigate to="/?tab=sale" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  )
}
