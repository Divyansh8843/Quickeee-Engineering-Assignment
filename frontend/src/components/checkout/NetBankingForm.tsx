import banksData from '../../data/banks.json'
import type { Bank } from '../../types/payment'

interface NetBankingFormProps {
  bankId: string
  onChange: (bankId: string, bankName: string) => void
  error?: string
}

const banks = banksData as Bank[]
const popular = banks.filter((b) => b.popular)
const others = banks.filter((b) => !b.popular)

export function NetBankingForm({ bankId, onChange, error }: NetBankingFormProps) {
  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-sm font-medium text-charcoal-600">Popular banks</p>
        <div className="flex flex-wrap gap-2">
          {popular.map((bank) => (
            <button
              key={bank.id}
              type="button"
              onClick={() => onChange(bank.id, bank.name)}
              aria-pressed={bankId === bank.id}
              className={[
                'rounded-soft border px-3 py-2 text-sm transition-colors',
                bankId === bank.id
                  ? 'border-charcoal-700 bg-charcoal-700 text-cream-50'
                  : 'border-cream-300 bg-white text-charcoal-700 hover:border-charcoal-400',
              ].join(' ')}
            >
              {bank.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label htmlFor="bank-select" className="mb-1.5 block text-sm font-medium text-charcoal-600">
          All banks
        </label>
        <select
          id="bank-select"
          className="input-field"
          value={bankId}
          onChange={(e) => {
            const bank = banks.find((b) => b.id === e.target.value)
            if (bank) onChange(bank.id, bank.name)
          }}
          aria-invalid={!!error}
        >
          <option value="">Select a bank</option>
          <optgroup label="Popular">
            {popular.map((bank) => (
              <option key={bank.id} value={bank.id}>
                {bank.name}
              </option>
            ))}
          </optgroup>
          <optgroup label="Other banks">
            {others.map((bank) => (
              <option key={bank.id} value={bank.id}>
                {bank.name}
              </option>
            ))}
          </optgroup>
        </select>
        {error && (
          <p className="mt-1 text-sm text-coral-600" role="alert">
            {error}
          </p>
        )}
      </div>
    </div>
  )
}
