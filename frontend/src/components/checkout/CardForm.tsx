import {
  detectCardBrand,
  formatCardNumber,
  formatExpiry,
} from '../../utils/paymentValidator'
import type { CardBrand } from '../../types/payment'

interface CardFormProps {
  cardholderName: string
  cardNumber: string
  expiry: string
  cvv: string
  onChange: (field: string, value: string) => void
  errors: Record<string, string>
}

const BRAND_LABEL: Record<CardBrand, string> = {
  visa: 'Visa',
  mastercard: 'Mastercard',
  rupay: 'RuPay',
  unknown: '',
}

export function CardForm({
  cardholderName,
  cardNumber,
  expiry,
  cvv,
  onChange,
  errors,
}: CardFormProps) {
  const brand = detectCardBrand(cardNumber)

  return (
    <div className="space-y-4">
      <p className="rounded-soft bg-cream-100 px-3 py-2 text-xs text-charcoal-400">
        Simulated payment only. Card details are never stored or sent to a real gateway.
      </p>

      <div>
        <label htmlFor="card-name" className="mb-1.5 block text-sm font-medium text-charcoal-600">
          Cardholder name
        </label>
        <input
          id="card-name"
          className="input-field"
          value={cardholderName}
          onChange={(e) => onChange('cardholderName', e.target.value)}
          autoComplete="cc-name"
          aria-invalid={!!errors.cardholderName}
        />
        {errors.cardholderName && (
          <p className="mt-1 text-sm text-coral-600" role="alert">
            {errors.cardholderName}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="card-number" className="mb-1.5 block text-sm font-medium text-charcoal-600">
          Card number
          {brand !== 'unknown' && (
            <span className="ml-2 text-xs font-normal text-sage-600">
              {BRAND_LABEL[brand]}
            </span>
          )}
        </label>
        <input
          id="card-number"
          className="input-field tracking-wider"
          inputMode="numeric"
          value={formatCardNumber(cardNumber)}
          onChange={(e) =>
            onChange('cardNumber', e.target.value.replace(/\D/g, '').slice(0, 16))
          }
          placeholder="XXXX XXXX XXXX XXXX"
          autoComplete="cc-number"
          aria-invalid={!!errors.cardNumber}
        />
        {errors.cardNumber && (
          <p className="mt-1 text-sm text-coral-600" role="alert">
            {errors.cardNumber}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="card-expiry" className="mb-1.5 block text-sm font-medium text-charcoal-600">
            Expiry (MM/YY)
          </label>
          <input
            id="card-expiry"
            className="input-field"
            inputMode="numeric"
            value={expiry}
            onChange={(e) => onChange('expiry', formatExpiry(e.target.value))}
            placeholder="MM/YY"
            autoComplete="cc-exp"
            aria-invalid={!!errors.expiry}
          />
          {errors.expiry && (
            <p className="mt-1 text-sm text-coral-600" role="alert">
              {errors.expiry}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="card-cvv" className="mb-1.5 block text-sm font-medium text-charcoal-600">
            CVV
          </label>
          <input
            id="card-cvv"
            className="input-field"
            type="password"
            inputMode="numeric"
            maxLength={4}
            value={cvv}
            onChange={(e) =>
              onChange('cvv', e.target.value.replace(/\D/g, '').slice(0, 4))
            }
            autoComplete="cc-csc"
            aria-invalid={!!errors.cvv}
          />
          {errors.cvv && (
            <p className="mt-1 text-sm text-coral-600" role="alert">
              {errors.cvv}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
