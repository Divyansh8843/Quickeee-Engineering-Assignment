import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem } from '../types/cart'
import type { Product, ProductVariant } from '../types/product'
import { makeCartItemId } from '../utils/priceCalculator'

interface CartState {
  items: CartItem[]
  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void
  removeItem: (itemId: string) => void
  updateQuantity: (itemId: string, quantity: number) => void
  updateVariant: (
    itemId: string,
    product: Product,
    variant: ProductVariant,
  ) => void
  clearCart: () => void
  getItemCount: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, variant, quantity = 1) => {
        const id = makeCartItemId(product.id, variant.id)
        const existing = get().items.find((item) => item.id === id)

        if (existing) {
          set({
            items: get().items.map((item) =>
              item.id === id
                ? { ...item, quantity: item.quantity + quantity }
                : item,
            ),
          })
          return
        }

        const newItem: CartItem = {
          id,
          productId: product.id,
          brand: product.brand,
          name: product.name,
          image: product.image,
          variantId: variant.id,
          variantLabel: variant.label,
          price: product.price,
          mrp: product.mrp,
          quantity,
        }

        set({ items: [...get().items, newItem] })
      },

      removeItem: (itemId) => {
        set({ items: get().items.filter((item) => item.id !== itemId) })
      },

      updateQuantity: (itemId, quantity) => {
        const qty = Math.floor(quantity)
        if (qty <= 0) {
          get().removeItem(itemId)
          return
        }
        set({
          items: get().items.map((item) =>
            item.id === itemId ? { ...item, quantity: Math.min(qty, 10) } : item,
          ),
        })
      },

      updateVariant: (itemId, product, variant) => {
        const items = get().items
        const current = items.find((i) => i.id === itemId)
        if (!current) return

        const newId = makeCartItemId(product.id, variant.id)

        // Same variant — no-op
        if (current.id === newId) return

        const duplicate = items.find((i) => i.id === newId)

        if (duplicate) {
          // Merge quantities into existing variant line, remove old
          set({
            items: items
              .filter((i) => i.id !== itemId)
              .map((i) =>
                i.id === newId
                  ? {
                      ...i,
                      quantity: Math.min(i.quantity + current.quantity, 10),
                    }
                  : i,
              ),
          })
          return
        }

        set({
          items: items.map((i) =>
            i.id === itemId
              ? {
                  ...i,
                  id: newId,
                  variantId: variant.id,
                  variantLabel: variant.label,
                }
              : i,
          ),
        })
      },

      clearCart: () => set({ items: [] }),

      getItemCount: () =>
        get().items.reduce((sum, item) => sum + item.quantity, 0),
    }),
    {
      name: 'nova-market-cart',
      partialize: (state) => ({ items: state.items }),
    },
  ),
)
