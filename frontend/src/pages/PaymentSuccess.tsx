import { useEffect } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { Printer } from 'lucide-react'
import { useOrderStore } from '../store/orderStore'
import { useCartStore } from '../store/cartStore'
import { useCouponStore } from '../store/couponStore'
import { useCheckoutStore } from '../store/checkoutStore'
import { SuccessAnimation } from '../components/success/SuccessAnimation'
import { OrderDetails } from '../components/success/OrderDetails'
import { Button } from '../components/common/Button'
import { formatCurrency } from '../utils/formatCurrency'

export function PaymentSuccess() {
  const { orderId } = useParams<{ orderId: string }>()
  const navigate = useNavigate()
  const getOrderById = useOrderStore((s) => s.getOrderById)
  const clearCart = useCartStore((s) => s.clearCart)
  const removeCoupon = useCouponStore((s) => s.removeCoupon)
  const clearCheckoutTemp = useCheckoutStore((s) => s.clearCheckoutTemp)

  const order = orderId ? getOrderById(orderId) : undefined

  // Ensure bag/coupon are cleared if user lands here after refresh
  useEffect(() => {
    if (order) {
      clearCart()
      removeCoupon()
      clearCheckoutTemp()
    }
  }, [order, clearCart, removeCoupon, clearCheckoutTemp])

  if (!orderId || !order) {
    return <Navigate to="/" replace />
  }

  const handleContinue = () => {
    clearCart()
    removeCoupon()
    clearCheckoutTemp()
    navigate('/')
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="page-shell py-10 sm:py-14">
      <motion.div
        className="mx-auto max-w-2xl text-center"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <SuccessAnimation />
        <h1 className="mt-6 font-display text-display-sm text-charcoal-800 sm:text-display-md">
          Order confirmed
        </h1>
        <p className="mt-2 text-charcoal-400">
          Thank you for shopping with NOVA MARKET. We&apos;ve received your
          payment of {formatCurrency(order.amountPaid)}.
        </p>
      </motion.div>

      <div className="mx-auto mt-10 max-w-2xl">
        <OrderDetails order={order} />

        <div className="mt-8 flex flex-col gap-3 sm:flex-row print:hidden">
          <Button fullWidth size="lg" onClick={handleContinue}>
            Continue shopping
          </Button>
          <Button fullWidth size="lg" variant="outline" onClick={handlePrint}>
            <Printer className="h-4 w-4" />
            Print receipt
          </Button>
        </div>

        <p className="mt-6 text-center text-sm text-charcoal-300 print:hidden">
          <Link to="/" className="underline-offset-2 hover:underline">
            Back to catalogue
          </Link>
        </p>
      </div>
    </div>
  )
}
