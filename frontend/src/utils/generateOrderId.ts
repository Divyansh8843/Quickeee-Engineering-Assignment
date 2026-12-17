function randomSegment(length: number): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let out = ''
  for (let i = 0; i < length; i += 1) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)]
  }
  return out
}

/** Unique order ID, e.g. NV-20260317-K7M2 */
export function generateOrderId(date = new Date()): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `QK-${y}${m}${d}-${randomSegment(4)}`
}

/** Unique transaction ID for mock payments */
export function generateTransactionId(): string {
  return `TXN${Date.now()}${randomSegment(6)}`
}

/** Estimated delivery: 3–5 business days from order date */
export function estimateDeliveryDate(from = new Date()): string {
  const result = new Date(from)
  let added = 0
  while (added < 4) {
    result.setDate(result.getDate() + 1)
    const day = result.getDay()
    if (day !== 0 && day !== 6) added += 1
  }
  return result.toISOString()
}

export function formatOrderDate(iso: string): string {
  return new Date(iso).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function formatDeliveryDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
