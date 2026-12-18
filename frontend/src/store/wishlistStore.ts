import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Product } from '../types/product'

interface WishlistState {
  ids: string[]
  toggle: (product: Product) => void
  remove: (productId: string) => void
  has: (productId: string) => boolean
  clear: () => void
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],

      toggle: (product) => {
        const exists = get().ids.includes(product.id)
        set({
          ids: exists
            ? get().ids.filter((id) => id !== product.id)
            : [...get().ids, product.id],
        })
      },

      remove: (productId) => {
        set({ ids: get().ids.filter((id) => id !== productId) })
      },

      has: (productId) => get().ids.includes(productId),

      clear: () => set({ ids: [] }),
    }),
    {
      name: 'quickeee-wishlist',
      partialize: (state) => ({ ids: state.ids }),
    },
  ),
)
