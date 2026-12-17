export interface CartItem {
  id: string
  productId: string
  brand: string
  name: string
  image: string
  variantId: string
  variantLabel: string
  price: number
  mrp: number
  quantity: number
}

export interface PriceSummary {
  totalMrp: number
  productDiscount: number
  couponDiscount: number
  deliveryFee: number
  amountPayable: number
  itemCount: number
  subtotal: number
  amountForFreeDelivery: number
  isFreeDelivery: boolean
  isEmpty: boolean
}
