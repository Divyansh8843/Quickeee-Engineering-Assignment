import type { Address, Order } from '../types/order'
import { cartItemsToOrderItems } from '../types/order'
import type { CartItem, PriceSummary } from '../types/cart'
import type { PaymentDetails } from '../types/payment'
import { paymentMethodLabel, validatePaymentDetails } from '../utils/paymentValidator'
import {
  estimateDeliveryDate,
  generateOrderId,
  generateTransactionId,
} from '../utils/generateOrderId'

export interface ProcessPaymentInput {
  items: CartItem[]
  address: Address
  payment: PaymentDetails
  priceSummary: PriceSummary
  couponCode: string | null
}

export interface ProcessPaymentResult {
  success: true
  order: Order
}

export interface ProcessPaymentError {
  success: false
  error: string
}

let processingLock = false
let lastProcessedKey: string | null = null

/**
 * Mock payment processor.
 * - No real gateway calls
 * - Never persists card numbers or CVV
 * - Blocks duplicate / concurrent processing
 */
export async function processMockPayment(
  input: ProcessPaymentInput,
  delayMs = 1800,
): Promise<ProcessPaymentResult | ProcessPaymentError> {
  const validation = validatePaymentDetails(
    input.payment,
    input.priceSummary.amountPayable,
  )

  if (!validation.valid) {
    const firstError = Object.values(validation.errors)[0] ?? 'Invalid payment'
    return { success: false, error: firstError }
  }

  if (input.items.length === 0 || input.priceSummary.isEmpty) {
    return { success: false, error: 'Your bag is empty' }
  }

  if (!input.address) {
    return { success: false, error: 'Select a delivery address' }
  }

  // Idempotency key based on cart + amount (not sensitive payment data)
  const idempotencyKey = [
    input.items.map((i) => `${i.id}:${i.quantity}`).join('|'),
    input.priceSummary.amountPayable,
    input.payment.method,
  ].join('::')

  if (processingLock) {
    return { success: false, error: 'Payment already in progress' }
  }

  if (lastProcessedKey === idempotencyKey) {
    return { success: false, error: 'This order was already placed' }
  }

  processingLock = true

  try {
    await sleep(delayMs)

    // Simulated UPI failure path
    if (
      input.payment.method === 'upi' &&
      input.payment.app === 'upi_id' &&
      input.payment.upiId?.trim().toLowerCase() === 'fail@upi'
    ) {
      return { success: false, error: 'UPI payment failed. Please try again.' }
    }

    const now = new Date()
    const order: Order = {
      id: generateOrderId(now),
      transactionId: generateTransactionId(),
      createdAt: now.toISOString(),
      estimatedDelivery: estimateDeliveryDate(now),
      paymentMethod: input.payment.method,
      paymentLabel: paymentMethodLabel(sanitizePaymentForLabel(input.payment)),
      address: input.address,
      items: cartItemsToOrderItems(input.items),
      priceSummary: input.priceSummary,
      couponCode: input.couponCode,
      amountPaid: input.priceSummary.amountPayable,
    }

    lastProcessedKey = idempotencyKey
    return { success: true, order }
  } finally {
    processingLock = false
  }
}

/** Strip sensitive fields before deriving display labels */
function sanitizePaymentForLabel(payment: PaymentDetails): PaymentDetails {
  if (payment.method === 'card') {
    return {
      ...payment,
      cardNumber: '',
      cvv: '',
    }
  }
  return payment
}

export function resetPaymentLock(): void {
  processingLock = false
  lastProcessedKey = null
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
