export type PaymentMethodType = 'upi' | 'card' | 'netbanking' | 'cod'

export type UpiApp = 'gpay' | 'phonepe' | 'paytm' | 'upi_id'

export type CardBrand = 'visa' | 'mastercard' | 'rupay' | 'unknown'

export interface UpiPaymentDetails {
  method: 'upi'
  app: UpiApp
  upiId?: string
}

export interface CardPaymentDetails {
  method: 'card'
  cardholderName: string
  /** Digits only — never persisted */
  cardNumber: string
  expiry: string
  /** Never persisted */
  cvv: string
  brand: CardBrand
}

export interface NetBankingPaymentDetails {
  method: 'netbanking'
  bankId: string
  bankName: string
}

export interface CodPaymentDetails {
  method: 'cod'
}

export type PaymentDetails =
  | UpiPaymentDetails
  | CardPaymentDetails
  | NetBankingPaymentDetails
  | CodPaymentDetails

export interface Bank {
  id: string
  name: string
  popular?: boolean
}

/**
 * COD eligibility is evaluated against the final amount payable
 * (after product + coupon discounts, including delivery fee).
 */
export const COD_MAX_AMOUNT = 5000
