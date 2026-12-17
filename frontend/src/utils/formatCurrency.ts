/**
 * Formats amounts in Indian Rupee notation, e.g. ₹1,299 or ₹12,499.
 */
export function formatCurrency(amount: number): string {
  const rounded = Math.round(amount)
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(rounded)
}

export function formatCurrencyCompact(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`
}

export function discountPercent(price: number, mrp: number): number {
  if (mrp <= 0 || price >= mrp) return 0
  return Math.round(((mrp - price) / mrp) * 100)
}
