import type { CardBrand, PaymentDetails, UpiApp } from '../types/payment'
import { COD_MAX_AMOUNT } from '../types/payment'

const UPI_REGEX = /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/

export function isValidUpiId(upiId: string): boolean {
  return UPI_REGEX.test(upiId.trim())
}

export function detectCardBrand(cardNumber: string): CardBrand {
  const digits = cardNumber.replace(/\D/g, '')

  if (/^4/.test(digits)) return 'visa'
  if (/^5[1-5]/.test(digits) || /^2(2[2-9]|[3-6]\d|7[01]|720)/.test(digits)) {
    return 'mastercard'
  }
  // RuPay BIN ranges (simplified common prefixes)
  if (
    /^(60|65|81|82|508)/.test(digits) ||
    /^353|356/.test(digits)
  ) {
    return 'rupay'
  }
  return 'unknown'
}

export function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 16)
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim()
}

export function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  if (digits.length <= 2) return digits
  return `${digits.slice(0, 2)}/${digits.slice(2)}`
}

export function isValidExpiry(expiry: string, now = new Date()): boolean {
  const match = /^(\d{2})\/(\d{2})$/.exec(expiry.trim())
  if (!match) return false

  const month = Number(match[1])
  const year = 2000 + Number(match[2])
  if (month < 1 || month > 12) return false

  const expiryDate = new Date(year, month, 0, 23, 59, 59, 999)
  return expiryDate >= now
}

export function isValidCvv(cvv: string): boolean {
  return /^\d{3,4}$/.test(cvv.trim())
}

export function isValidCardNumber(cardNumber: string): boolean {
  const digits = cardNumber.replace(/\D/g, '')
  if (digits.length < 13 || digits.length > 16) return false
  return luhnCheck(digits)
}

function luhnCheck(digits: string): boolean {
  let sum = 0
  let alternate = false
  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let n = Number(digits[i])
    if (alternate) {
      n *= 2
      if (n > 9) n -= 9
    }
    sum += n
    alternate = !alternate
  }
  return sum % 10 === 0
}

/**
 * COD is eligible when final amount payable (post discounts + delivery) is under ₹5,000.
 */
export function isCodEligible(amountPayable: number): boolean {
  return amountPayable > 0 && amountPayable < COD_MAX_AMOUNT
}

export function getCodUnavailableReason(amountPayable: number): string | null {
  if (amountPayable <= 0) return 'Cart is empty'
  if (amountPayable >= COD_MAX_AMOUNT) {
    return `Cash on Delivery is only available for orders under ₹${COD_MAX_AMOUNT.toLocaleString('en-IN')}`
  }
  return null
}

export interface PaymentValidationResult {
  valid: boolean
  errors: Record<string, string>
}

export function validatePaymentDetails(
  details: PaymentDetails | null,
  amountPayable: number,
): PaymentValidationResult {
  const errors: Record<string, string> = {}

  if (!details) {
    return { valid: false, errors: { method: 'Select a payment method' } }
  }

  switch (details.method) {
    case 'upi':
      return validateUpi(details.app, details.upiId)
    case 'card':
      return validateCard(details)
    case 'netbanking':
      if (!details.bankId) {
        errors.bank = 'Select a bank'
      }
      return { valid: Object.keys(errors).length === 0, errors }
    case 'cod':
      if (!isCodEligible(amountPayable)) {
        errors.cod =
          getCodUnavailableReason(amountPayable) ?? 'COD unavailable'
      }
      return { valid: Object.keys(errors).length === 0, errors }
    default:
      return { valid: false, errors: { method: 'Unsupported payment method' } }
  }
}

function validateUpi(app: UpiApp, upiId?: string): PaymentValidationResult {
  const errors: Record<string, string> = {}

  if (app === 'upi_id') {
    if (!upiId?.trim()) {
      errors.upiId = 'Enter your UPI ID'
    } else if (!isValidUpiId(upiId)) {
      errors.upiId = 'Enter a valid UPI ID (e.g. name@oksbi)'
    } else if (upiId.trim().toLowerCase() === 'fail@upi') {
      // Mock failure path for demo
      errors.upiId = 'This UPI ID could not be verified. Try another.'
    }
  }

  return { valid: Object.keys(errors).length === 0, errors }
}

function validateCard(details: {
  cardholderName: string
  cardNumber: string
  expiry: string
  cvv: string
}): PaymentValidationResult {
  const errors: Record<string, string> = {}

  if (!details.cardholderName.trim()) {
    errors.cardholderName = 'Enter cardholder name'
  } else if (details.cardholderName.trim().length < 2) {
    errors.cardholderName = 'Name looks too short'
  }

  if (!isValidCardNumber(details.cardNumber)) {
    errors.cardNumber = 'Enter a valid card number'
  }

  if (!isValidExpiry(details.expiry)) {
    errors.expiry = 'Enter a valid MM/YY expiry'
  }

  if (!isValidCvv(details.cvv)) {
    errors.cvv = 'Enter a valid CVV'
  }

  return { valid: Object.keys(errors).length === 0, errors }
}

export function paymentMethodLabel(details: PaymentDetails): string {
  switch (details.method) {
    case 'upi': {
      const labels: Record<UpiApp, string> = {
        gpay: 'Google Pay',
        phonepe: 'PhonePe',
        paytm: 'Paytm',
        upi_id: details.upiId ? `UPI (${details.upiId})` : 'UPI',
      }
      return labels[details.app]
    }
    case 'card':
      return `Card (${details.brand === 'unknown' ? 'Card' : details.brand.toUpperCase()})`
    case 'netbanking':
      return `Net Banking — ${details.bankName}`
    case 'cod':
      return 'Cash on Delivery'
    default:
      return 'Payment'
  }
}

/** Test card numbers that pass Luhn (for demo only — never stored) */
export const DEMO_CARDS = {
  visa: '4111111111111111',
  mastercard: '5555555555554444',
  rupay: '6080000000000000',
} as const
