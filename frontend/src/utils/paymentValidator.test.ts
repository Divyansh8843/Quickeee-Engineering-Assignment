import { describe, expect, it } from 'vitest'
import {
  isValidUpiId,
  detectCardBrand,
  isCodEligible,
  isValidCardNumber,
  isValidExpiry,
  formatCardNumber,
  DEMO_CARDS,
} from './paymentValidator'

describe('paymentValidator', () => {
  it('validates UPI IDs', () => {
    expect(isValidUpiId('you@oksbi')).toBe(true)
    expect(isValidUpiId('bad')).toBe(false)
    expect(isValidUpiId('a@b')).toBe(false)
  })

  it('detects card brands', () => {
    expect(detectCardBrand(DEMO_CARDS.visa)).toBe('visa')
    expect(detectCardBrand(DEMO_CARDS.mastercard)).toBe('mastercard')
    expect(detectCardBrand(DEMO_CARDS.rupay)).toBe('rupay')
  })

  it('passes Luhn for demo cards', () => {
    expect(isValidCardNumber(DEMO_CARDS.visa)).toBe(true)
    expect(isValidCardNumber(DEMO_CARDS.mastercard)).toBe(true)
  })

  it('formats card number in groups of four', () => {
    expect(formatCardNumber('4111111111111111')).toBe('4111 1111 1111 1111')
  })

  it('validates expiry', () => {
    expect(isValidExpiry('12/99')).toBe(true)
    expect(isValidExpiry('13/30')).toBe(false)
    expect(isValidExpiry('01/20')).toBe(false)
  })

  it('COD eligible under ₹5000 post-discount payable', () => {
    expect(isCodEligible(4999)).toBe(true)
    expect(isCodEligible(5000)).toBe(false)
    expect(isCodEligible(0)).toBe(false)
  })
})
