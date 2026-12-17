import { MapPin } from 'lucide-react'
import type { Address } from '../../types/order'

interface AddressCardProps {
  address: Address
  selected: boolean
  onSelect: (id: string) => void
}

export function AddressCard({ address, selected, onSelect }: AddressCardProps) {
  return (
    <label
      className={[
        'flex cursor-pointer gap-3 rounded-soft border p-4 transition-colors',
        selected
          ? 'border-charcoal-700 bg-white shadow-soft'
          : 'border-cream-300 bg-cream-50 hover:border-charcoal-300',
      ].join(' ')}
    >
      <input
        type="radio"
        name="delivery-address"
        checked={selected}
        onChange={() => onSelect(address.id)}
        className="mt-1 text-coral-500 focus:ring-coral-500"
      />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-coral-500" aria-hidden />
          <p className="font-medium text-charcoal-800">{address.fullName}</p>
          {address.isDefault && (
            <span className="rounded bg-cream-200 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-charcoal-500">
              Default
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-charcoal-500">
          {address.line1}
          {address.line2 ? `, ${address.line2}` : ''}
        </p>
        <p className="text-sm text-charcoal-500">
          {address.city}, {address.state} — {address.pincode}
        </p>
        <p className="mt-1 text-sm text-charcoal-400">+91 {address.phone}</p>
      </div>
    </label>
  )
}
