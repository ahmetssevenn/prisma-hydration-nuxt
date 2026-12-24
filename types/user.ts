/** Firebase'de (Auth + Firestore) tutulan kullanıcıya özel verinin tipleri */
import type { Product, ProductVariant } from './catalog'

export interface AuthUser {
  uid: string
  email: string
}

export interface UserProfile {
  uid: string
  email: string
  firstName: string
  lastName: string
  phone: string
  /** Ticari elektronik ileti onayı */
  marketingConsent?: boolean
  createdAt: string
}

/** Sepetin saklanan hâli: fiyat tutulmaz, her açılışta API'den güncel ürün alınır */
export interface CartLine {
  productId: string
  variantId: string
  quantity: number
}

/** Sepetin ekranda gösterilen hâli */
export interface CartItem extends CartLine {
  product: Product
  variant: ProductVariant
}

export interface Cart {
  uid: string
  lines: CartLine[]
  updatedAt: string
}

export interface Favorites {
  uid: string
  productIds: string[]
}

export interface AddressInput {
  title: string
  fullName: string
  phone: string
  city: string
  district: string
  line: string
  zip: string
}

export interface Address extends AddressInput {
  id: string
  uid: string
}

export type OrderStatus = 'preparing' | 'shipped' | 'delivered'

export interface OrderItem {
  productId: string
  slug: string
  name: string
  variantLabel: string
  image: string
  unitPrice: number
  quantity: number
}

export interface OrderTotals {
  subtotal: number
  discount: number
  shipping: number
  total: number
}

export interface Order {
  id: string
  uid: string
  createdAt: string
  status: OrderStatus
  items: OrderItem[]
  address: AddressInput
  shippingMethod: string
  /** Kart numarası saklanmaz, yalnızca son dört hane */
  cardLast4: string
  totals: OrderTotals
}

export interface Review {
  id: string
  uid: string
  productId: string
  productName: string
  productSlug: string
  author: string
  rating: number
  title: string
  text: string
  createdAt: string
}

/** Firestore koleksiyonları ve içlerindeki belge tipleri */
export interface CollectionMap {
  users: UserProfile
  carts: Cart
  favorites: Favorites
  addresses: Address
  orders: Order
  reviews: Review
}

export type CollectionName = keyof CollectionMap
