import { useEffect, useMemo, useState, type ReactNode } from 'react'
import {
  Building2,
  CreditCard,
  Banknote,
  Smartphone,
} from 'lucide-react'
import type {
  CardBrand,
  PaymentDetails,
  PaymentMethodType,
  UpiApp,
} from '../../types/payment'
import {
  detectCardBrand,
  getCodUnavailableReason,
  isCodEligible,
  validatePaymentDetails,
} from '../../utils/paymentValidator'
import { formatCurrency } from '../../utils/formatCurrency'
import { UpiForm } from './UpiForm'
import { CardForm } from './CardForm'
import { NetBankingForm } from './NetBankingForm'

interface PaymentMethodsProps {
  amountPayable: number
  selectedMethod: PaymentMethodType | null
  onMethodChange: (method: PaymentMethodType) => void
  onValidityChange: (valid: boolean, details: PaymentDetails | null) => void
}

export function PaymentMethods({
  amountPayable,
  selectedMethod,
  onMethodChange,
  onValidityChange,
}: PaymentMethodsProps) {
  const [upiApp, setUpiApp] = useState<UpiApp>('gpay')
  const [upiId, setUpiId] = useState('')
  const [card, setCard] = useState({
    cardholderName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  })
  const [bankId, setBankId] = useState('')
  const [bankName, setBankName] = useState('')

  const codOk = isCodEligible(amountPayable)
  const codReason = getCodUnavailableReason(amountPayable)

  const details: PaymentDetails | null = useMemo(() => {
    if (!selectedMethod) return null
    switch (selectedMethod) {
      case 'upi':
        return { method: 'upi', app: upiApp, upiId }
      case 'card': {
        const brand: CardBrand = detectCardBrand(card.cardNumber)
        return { method: 'card', ...card, brand }
      }
      case 'netbanking':
        return { method: 'netbanking', bankId, bankName }
      case 'cod':
        return { method: 'cod' }
      default:
        return null
    }
  }, [selectedMethod, upiApp, upiId, card, bankId, bankName])

  const validation = useMemo(
    () => validatePaymentDetails(details, amountPayable),
    [details, amountPayable],
  )

  useEffect(() => {
    onValidityChange(validation.valid, details)
  }, [validation.valid, details, onValidityChange])

  const methods: {
    id: PaymentMethodType
    label: string
    icon: ReactNode
    disabled?: boolean
    hint?: string
  }[] = [
    {
      id: 'upi',
      label: 'UPI',
      icon: <Smartphone className="h-4 w-4" />,
    },
    {
      id: 'card',
      label: 'Card',
      icon: <CreditCard className="h-4 w-4" />,
    },
    {
      id: 'netbanking',
      label: 'Net Banking',
      icon: <Building2 className="h-4 w-4" />,
    },
    {
      id: 'cod',
      label: 'Cash on Delivery',
      icon: <Banknote className="h-4 w-4" />,
      disabled: !codOk,
      hint: codReason ?? undefined,
    },
  ]

  return (
    <div className="space-y-4">
      <div className="space-y-2" role="radiogroup" aria-label="Payment method">
        {methods.map((method) => (
          <div key={method.id}>
            <button
              type="button"
              role="radio"
              aria-checked={selectedMethod === method.id}
              disabled={method.disabled}
              onClick={() => onMethodChange(method.id)}
              className={[
                'flex w-full items-center gap-3 rounded-soft border px-4 py-3 text-left transition-colors',
                method.disabled
                  ? 'cursor-not-allowed border-cream-200 bg-cream-100 text-charcoal-300'
                  : selectedMethod === method.id
                    ? 'border-charcoal-700 bg-white shadow-soft'
                    : 'border-cream-300 bg-cream-50 hover:border-charcoal-400',
              ].join(' ')}
            >
              <span
                className={[
                  'flex h-8 w-8 items-center justify-center rounded-soft',
                  selectedMethod === method.id && !method.disabled
                    ? 'bg-coral-50 text-coral-500'
                    : 'bg-cream-200 text-charcoal-400',
                ].join(' ')}
              >
                {method.icon}
              </span>
              <span className="flex-1">
                <span className="block text-sm font-medium">{method.label}</span>
                {method.disabled && method.hint && (
                  <span className="mt-0.5 block text-xs text-coral-500">
                    {method.hint}
                  </span>
                )}
              </span>
            </button>

            {selectedMethod === method.id && !method.disabled && (
              <div className="mt-3 rounded-soft border border-cream-200 bg-white p-4">
                {method.id === 'upi' && (
                  <UpiForm
                    app={upiApp}
                    upiId={upiId}
                    onAppChange={setUpiApp}
                    onUpiIdChange={setUpiId}
                    error={validation.errors.upiId}
                  />
                )}
                {method.id === 'card' && (
                  <CardForm
                    {...card}
                    onChange={(field, value) =>
                      setCard((prev) => ({ ...prev, [field]: value }))
                    }
                    errors={validation.errors}
                  />
                )}
                {method.id === 'netbanking' && (
                  <NetBankingForm
                    bankId={bankId}
                    onChange={(id, name) => {
                      setBankId(id)
                      setBankName(name)
                    }}
                    error={validation.errors.bank}
                  />
                )}
                {method.id === 'cod' && (
                  <p className="text-sm text-charcoal-500">
                    Pay {formatCurrency(amountPayable)} in cash when your order
                    arrives. Available for orders under ₹5,000.
                  </p>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
