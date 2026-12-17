import type { ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '../common/Button'
import type { Address } from '../../types/order'

const addressSchema = z.object({
  fullName: z.string().min(2, 'Enter full name'),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit mobile number'),
  line1: z.string().min(3, 'Enter address line 1'),
  line2: z.string().optional(),
  city: z.string().min(2, 'Enter city'),
  state: z.string().min(2, 'Enter state'),
  pincode: z.string().regex(/^\d{6}$/, 'Enter a valid 6-digit pincode'),
})

type AddressFormValues = z.infer<typeof addressSchema>

interface AddressFormProps {
  onSave: (address: Omit<Address, 'id'>) => void
  onCancel: () => void
}

export function AddressForm({ onSave, onCancel }: AddressFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      line1: '',
      line2: '',
      city: '',
      state: '',
      pincode: '',
    },
  })

  const onSubmit = (values: AddressFormValues) => {
    onSave({
      fullName: values.fullName.trim(),
      phone: values.phone.trim(),
      line1: values.line1.trim(),
      line2: values.line2?.trim() || undefined,
      city: values.city.trim(),
      state: values.state.trim(),
      pincode: values.pincode.trim(),
    })
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <Field label="Full name" error={errors.fullName?.message}>
        <input className="input-field" {...register('fullName')} autoComplete="name" />
      </Field>

      <Field label="Mobile number" error={errors.phone?.message}>
        <input
          className="input-field"
          inputMode="numeric"
          maxLength={10}
          {...register('phone')}
          autoComplete="tel"
        />
      </Field>

      <Field label="Address line 1" error={errors.line1?.message}>
        <input className="input-field" {...register('line1')} autoComplete="address-line1" />
      </Field>

      <Field label="Address line 2 (optional)" error={errors.line2?.message}>
        <input className="input-field" {...register('line2')} autoComplete="address-line2" />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="City" error={errors.city?.message}>
          <input className="input-field" {...register('city')} autoComplete="address-level2" />
        </Field>
        <Field label="State" error={errors.state?.message}>
          <input className="input-field" {...register('state')} autoComplete="address-level1" />
        </Field>
      </div>

      <Field label="Pincode" error={errors.pincode?.message}>
        <input
          className="input-field"
          inputMode="numeric"
          maxLength={6}
          {...register('pincode')}
          autoComplete="postal-code"
        />
      </Field>

      <div className="flex gap-3 pt-2">
        <Button type="button" variant="ghost" onClick={onCancel} fullWidth>
          Cancel
        </Button>
        <Button type="submit" loading={isSubmitting} fullWidth>
          Save address
        </Button>
      </div>
    </form>
  )
}

function Field({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: ReactNode
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-charcoal-600">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1 text-sm text-coral-600" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}
