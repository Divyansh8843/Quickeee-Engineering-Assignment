import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { Loader2 } from 'lucide-react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  loading?: boolean
  fullWidth?: boolean
}

const variants: Record<Variant, string> = {
  primary:
    'bg-coral-500 text-white hover:bg-coral-600 disabled:bg-coral-300 shadow-soft',
  secondary:
    'bg-charcoal-700 text-cream-50 hover:bg-charcoal-800 disabled:bg-charcoal-300',
  ghost: 'bg-transparent text-charcoal-700 hover:bg-cream-200 disabled:text-charcoal-300',
  outline:
    'border border-charcoal-700 text-charcoal-700 hover:bg-charcoal-700 hover:text-cream-50 disabled:border-charcoal-200 disabled:text-charcoal-300',
  danger:
    'bg-transparent text-coral-600 hover:bg-coral-50 disabled:text-coral-300',
}

const sizes: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-6 py-3.5 text-base',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      fullWidth = false,
      className = '',
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || loading}
        className={[
          'inline-flex items-center justify-center gap-2 rounded-soft font-medium transition-colors',
          'disabled:cursor-not-allowed',
          variants[variant],
          sizes[size],
          fullWidth ? 'w-full' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden />}
        {children}
      </button>
    )
  },
)

Button.displayName = 'Button'
