import { useCallback, useRef, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Plus } from 'lucide-react'
import { usePriceSummary } from '../hooks/usePriceSummary'
import { useCheckoutStore } from '../store/checkoutStore'
import { useOrderStore } from '../store/orderStore'
import { AddressCard } from '../components/checkout/AddressCard'
import { AddressForm } from '../components/checkout/AddressForm'
import { OrderSummary } from '../components/checkout/OrderSummary'
import { PaymentMethods } from '../components/checkout/PaymentMethods'
import { Button } from '../components/common/Button'
import { Modal } from '../components/common/Modal'
import { formatCurrency } from '../utils/formatCurrency'
import { processMockPayment } from '../services/mockPaymentService'
import type { PaymentDetails, PaymentMethodType } from '../types/payment'

export function Checkout() {
  const navigate = useNavigate()
  const { items, summary, appliedCode } = usePriceSummary()
  const addresses = useCheckoutStore((s) => s.addresses)
  const selectedAddressId = useCheckoutStore((s) => s.selectedAddressId)
  const selectAddress = useCheckoutStore((s) => s.selectAddress)
  const addAddress = useCheckoutStore((s) => s.addAddress)
  const setPaymentMethod = useCheckoutStore((s) => s.setPaymentMethod)
  const selectedPaymentMethod = useCheckoutStore((s) => s.selectedPaymentMethod)
  const isProcessing = useCheckoutStore((s) => s.isProcessing)
  const setProcessing = useCheckoutStore((s) => s.setProcessing)
  const getSelectedAddress = useCheckoutStore((s) => s.getSelectedAddress)
  const addOrder = useOrderStore((s) => s.addOrder)

  const [showAddressForm, setShowAddressForm] = useState(false)
  const [paymentValid, setPaymentValid] = useState(false)
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetails | null>(null)
  const payingRef = useRef(false)

  const handleValidityChange = useCallback(
    (valid: boolean, details: PaymentDetails | null) => {
      setPaymentValid(valid)
      setPaymentDetails(details)
    },
    [],
  )

  // Avoid bouncing to /bag while payment is finishing (cart clears on success page)
  if (summary.isEmpty && !isProcessing && !payingRef.current) {
    return <Navigate to="/bag" replace />
  }

  const handlePay = async () => {
    if (payingRef.current || isProcessing) return

    const address = getSelectedAddress()
    if (!address) {
      toast.error('Select a delivery address')
      return
    }
    if (!paymentDetails || !paymentValid) {
      toast.error('Complete your payment details')
      return
    }

    payingRef.current = true
    setProcessing(true)

    try {
      const result = await processMockPayment({
        items,
        address,
        payment: paymentDetails,
        priceSummary: summary,
        couponCode: appliedCode,
      })

      if (!result.success) {
        toast.error(result.error)
        return
      }

      // Persist order first, then navigate. Cart/coupon are cleared on the
      // success screen so Checkout does not redirect to /bag mid-transition.
      addOrder(result.order)
      useCheckoutStore.getState().clearCheckoutTemp()
      navigate(`/success/${result.order.id}`, { replace: true })
    } catch {
      toast.error('Something went wrong. Please try again.')
    } finally {
      setProcessing(false)
      payingRef.current = false
    }
  }

  return (
    <div className="page-shell py-8 sm:py-10">
      <header className="mb-8">
        <h1 className="font-display text-display-sm text-charcoal-800 sm:text-display-md">
          Checkout
        </h1>
        <p className="mt-1 text-sm text-charcoal-400">
          Secure mock payment — no real charges
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div className="space-y-8">
          <section>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="font-display text-xl text-charcoal-800">
                Delivery address
              </h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowAddressForm(true)}
              >
                <Plus className="h-4 w-4" />
                Add new
              </Button>
            </div>
            <div className="space-y-3">
              {addresses.map((address) => (
                <AddressCard
                  key={address.id}
                  address={address}
                  selected={selectedAddressId === address.id}
                  onSelect={selectAddress}
                />
              ))}
            </div>
          </section>

          <section>
            <h2 className="mb-4 font-display text-xl text-charcoal-800">
              Payment method
            </h2>
            <PaymentMethods
              amountPayable={summary.amountPayable}
              selectedMethod={selectedPaymentMethod}
              onMethodChange={(method: PaymentMethodType) =>
                setPaymentMethod(method)
              }
              onValidityChange={handleValidityChange}
            />
          </section>

          {/* Desktop pay button */}
          <div className="hidden lg:block">
            <Button
              fullWidth
              size="lg"
              disabled={!paymentValid || !selectedAddressId || isProcessing}
              loading={isProcessing}
              onClick={handlePay}
            >
              {isProcessing
                ? 'Processing…'
                : `Pay ${formatCurrency(summary.amountPayable)}`}
            </Button>
          </div>
        </div>

        <div className="hidden lg:block">
          <OrderSummary
            items={items}
            summary={summary}
            couponCode={appliedCode}
            sticky
          />
        </div>
      </div>

      {/* Mobile sticky summary + pay */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-cream-200 bg-cream-50/95 p-4 backdrop-blur-md lg:hidden">
        <div className="mx-auto flex max-w-content items-center justify-between gap-4">
          <div>
            <p className="text-xs text-charcoal-400">Amount payable</p>
            <p className="font-semibold tabular-nums text-charcoal-800">
              {formatCurrency(summary.amountPayable)}
            </p>
          </div>
          <Button
            size="lg"
            disabled={!paymentValid || !selectedAddressId || isProcessing}
            loading={isProcessing}
            onClick={handlePay}
            className="min-w-[10rem]"
          >
            {isProcessing ? 'Processing…' : 'Pay now'}
          </Button>
        </div>
      </div>

      {/* Spacer for mobile sticky bar */}
      <div className="h-24 lg:hidden" aria-hidden />

      <Modal
        open={showAddressForm}
        onClose={() => setShowAddressForm(false)}
        title="Add delivery address"
      >
        <AddressForm
          onCancel={() => setShowAddressForm(false)}
          onSave={(address) => {
            addAddress(address)
            setShowAddressForm(false)
            toast.success('Address saved')
          }}
        />
      </Modal>
    </div>
  )
}
