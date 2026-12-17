import { useState, type FormEvent } from 'react'
import { Button } from '../common/Button'

interface CouponInputProps {
  onApply: (code: string) => { success: boolean; error?: string }
  disabled?: boolean
}

export function CouponInput({ onApply, disabled }: CouponInputProps) {
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const result = onApply(code)
    if (!result.success) {
      setError(result.error ?? 'Could not apply coupon')
      return
    }
    setError(null)
    setCode('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2" noValidate>
      <label htmlFor="coupon-code" className="label-caps block">
        Have a coupon code?
      </label>
      <div className="flex gap-2">
        <input
          id="coupon-code"
          type="text"
          value={code}
          onChange={(e) => {
            setCode(e.target.value.toUpperCase())
            setError(null)
          }}
          placeholder="Enter code"
          disabled={disabled}
          className="input-field uppercase tracking-wide"
          aria-invalid={!!error}
          aria-describedby={error ? 'coupon-error' : undefined}
          autoComplete="off"
        />
        <Button type="submit" variant="secondary" disabled={disabled || !code.trim()}>
          Apply
        </Button>
      </div>
      {error && (
        <p id="coupon-error" className="text-sm text-coral-600" role="alert">
          {error}
        </p>
      )}
    </form>
  )
}
