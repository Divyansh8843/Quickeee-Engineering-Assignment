import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Address } from '../types/order'
import type { PaymentMethodType } from '../types/payment'
import addressesData from '../data/addresses.json'

interface CheckoutState {
  addresses: Address[]
  selectedAddressId: string | null
  selectedPaymentMethod: PaymentMethodType | null
  isProcessing: boolean
  addAddress: (address: Omit<Address, 'id'>) => Address
  selectAddress: (id: string) => void
  setPaymentMethod: (method: PaymentMethodType | null) => void
  setProcessing: (value: boolean) => void
  getSelectedAddress: () => Address | null
  clearCheckoutTemp: () => void
}

const seedAddresses = addressesData as Address[]

export const useCheckoutStore = create<CheckoutState>()(
  persist(
    (set, get) => ({
      addresses: seedAddresses,
      selectedAddressId: seedAddresses.find((a) => a.isDefault)?.id ?? seedAddresses[0]?.id ?? null,
      selectedPaymentMethod: null,
      isProcessing: false,

      addAddress: (address) => {
        const newAddress: Address = {
          ...address,
          id: `addr-${Date.now()}`,
          isDefault: false,
        }
        set({
          addresses: [...get().addresses, newAddress],
          selectedAddressId: newAddress.id,
        })
        return newAddress
      },

      selectAddress: (id) => set({ selectedAddressId: id }),

      setPaymentMethod: (method) => set({ selectedPaymentMethod: method }),

      setProcessing: (value) => set({ isProcessing: value }),

      getSelectedAddress: () => {
        const id = get().selectedAddressId
        return get().addresses.find((a) => a.id === id) ?? null
      },

      clearCheckoutTemp: () =>
        set({
          selectedPaymentMethod: null,
          isProcessing: false,
        }),
    }),
    {
      name: 'nova-market-checkout',
      partialize: (state) => ({
        addresses: state.addresses,
        selectedAddressId: state.selectedAddressId,
        // Never persist payment method details or processing flag
      }),
    },
  ),
)
