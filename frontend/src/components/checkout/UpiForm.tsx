import type { UpiApp } from '../../types/payment'

interface UpiFormProps {
  app: UpiApp
  upiId: string
  onAppChange: (app: UpiApp) => void
  onUpiIdChange: (value: string) => void
  error?: string
}

const APPS: { id: UpiApp; label: string }[] = [
  { id: 'gpay', label: 'Google Pay' },
  { id: 'phonepe', label: 'PhonePe' },
  { id: 'paytm', label: 'Paytm' },
  { id: 'upi_id', label: 'Enter UPI ID' },
]

export function UpiForm({
  app,
  upiId,
  onAppChange,
  onUpiIdChange,
  error,
}: UpiFormProps) {
  return (
    <div className="space-y-4">
      <fieldset>
        <legend className="mb-2 text-sm font-medium text-charcoal-600">
          Choose UPI app
        </legend>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {APPS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onAppChange(item.id)}
              aria-pressed={app === item.id}
              className={[
                'rounded-soft border px-3 py-2.5 text-sm transition-colors',
                app === item.id
                  ? 'border-charcoal-700 bg-charcoal-700 text-cream-50'
                  : 'border-cream-300 bg-white text-charcoal-700 hover:border-charcoal-400',
              ].join(' ')}
            >
              {item.label}
            </button>
          ))}
        </div>
      </fieldset>

      {app === 'upi_id' && (
        <div>
          <label htmlFor="upi-id" className="mb-1.5 block text-sm font-medium text-charcoal-600">
            UPI ID
          </label>
          <input
            id="upi-id"
            type="text"
            value={upiId}
            onChange={(e) => onUpiIdChange(e.target.value)}
            placeholder="name@oksbi"
            className="input-field"
            aria-invalid={!!error}
            aria-describedby={error ? 'upi-error' : undefined}
            autoComplete="off"
          />
          {error && (
            <p id="upi-error" className="mt-1 text-sm text-coral-600" role="alert">
              {error}
            </p>
          )}
          <p className="mt-1 text-xs text-charcoal-300">
            Demo tip: use a valid ID like you@oksbi. fail@upi simulates failure.
          </p>
        </div>
      )}

      {app !== 'upi_id' && (
        <p className="text-sm text-charcoal-400">
          You&apos;ll confirm this mock payment in the {APPS.find((a) => a.id === app)?.label} app flow.
        </p>
      )}
    </div>
  )
}
