interface LoaderProps {
  label?: string
}

export function Loader({ label = 'Loading…' }: LoaderProps) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-4 py-16"
      role="status"
      aria-live="polite"
    >
      <div className="relative h-10 w-10">
        <div className="absolute inset-0 rounded-full border-2 border-cream-300" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-coral-500" />
      </div>
      <p className="text-sm text-charcoal-400">{label}</p>
    </div>
  )
}

export function ProductSkeleton() {
  return (
    <div className="animate-pulse space-y-3" aria-hidden>
      <div className="aspect-[4/5] rounded-soft bg-cream-200" />
      <div className="h-3 w-1/3 rounded bg-cream-200" />
      <div className="h-4 w-3/4 rounded bg-cream-200" />
      <div className="h-4 w-1/2 rounded bg-cream-200" />
    </div>
  )
}
