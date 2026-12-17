import { Minus, Plus } from 'lucide-react'

interface QuantityStepperProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  label?: string
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 10,
  label = 'Quantity',
}: QuantityStepperProps) {
  return (
    <div
      className="inline-flex items-center rounded-soft border border-cream-300 bg-white"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        className="flex h-9 w-9 items-center justify-center text-charcoal-600 hover:bg-cream-100 disabled:text-charcoal-200"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="min-w-[2rem] text-center text-sm font-medium tabular-nums" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className="flex h-9 w-9 items-center justify-center text-charcoal-600 hover:bg-cream-100 disabled:text-charcoal-200"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
