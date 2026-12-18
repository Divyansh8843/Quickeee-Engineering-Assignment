import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const DELIVERY_LOCATIONS = [
  'Mumbai',
  'Bengaluru',
  'Delhi NCR',
  'Pune',
  'Hyderabad',
  'Chennai',
] as const

interface LocationState {
  location: string | null
  setLocation: (location: string) => void
  clearLocation: () => void
}

export const useLocationStore = create<LocationState>()(
  persist(
    (set) => ({
      location: null,
      setLocation: (location) => set({ location }),
      clearLocation: () => set({ location: null }),
    }),
    {
      name: 'quickeee-location',
      partialize: (state) => ({ location: state.location }),
    },
  ),
)
