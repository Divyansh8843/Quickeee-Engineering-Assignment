import type { CartItem } from './cart'
import type { PaymentMethodType } from './payment'
import type { PriceSummary } from './cart'

export interface Address {
  id: string
  fullName: string
  phone: string
  line1: string
  line2?: string
  city: string
  state: string
  pincode: string
  isDefault?: boolean
}

export interface OrderItem {
  productId: string
  name: string
  brand: string
  image: string
  variantLabel: string
  price: number
  mrp: number
  quantity: number
}

export interface Order {
  id: string
  transactionId: string
  createdAt: string
  estimatedDelivery: string
  paymentMethod: PaymentMethodType
  paymentLabel: string
  address: Address
  items: OrderItem[]
  priceSummary: PriceSummary
  couponCode: string | null
  amountPaid: number
}

export function cartItemsToOrderItems(items: CartItem[]): OrderItem[] {
  return items.map((item) => ({
    productId: item.productId,
    name: item.name,
    brand: item.brand,
    image: item.image,
    variantLabel: item.variantLabel,
    price: item.price,
    mrp: item.mrp,
    quantity: item.quantity,
  }))
}
