import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Order } from '../types/order'

interface OrderState {
  orders: Order[]
  lastOrderId: string | null
  addOrder: (order: Order) => void
  getOrderById: (id: string) => Order | undefined
  getLastOrder: () => Order | null
  clearLastOrderPointer: () => void
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set, get) => ({
      orders: [],
      lastOrderId: null,

      addOrder: (order) => {
        // Prevent duplicate order IDs
        if (get().orders.some((o) => o.id === order.id)) return
        set({
          orders: [order, ...get().orders],
          lastOrderId: order.id,
        })
      },

      getOrderById: (id) => get().orders.find((o) => o.id === id),

      getLastOrder: () => {
        const id = get().lastOrderId
        if (!id) return null
        return get().orders.find((o) => o.id === id) ?? null
      },

      clearLastOrderPointer: () => set({ lastOrderId: null }),
    }),
    {
      name: 'nova-market-orders',
      partialize: (state) => ({
        orders: state.orders,
        lastOrderId: state.lastOrderId,
      }),
    },
  ),
)
