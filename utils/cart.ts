import type { CartItem, CartLine, Coupon, OrderTotals, Product, ShippingMethod } from '~/types'

export const MAX_QUANTITY = 20

const isSame = (a: CartLine, b: CartLine) => a.productId === b.productId && a.variantId === b.variantId

/** Satırı ekler; aynı ürün ve seçenek zaten varsa adedi artırır. */
export function addLine(lines: CartLine[], added: CartLine): CartLine[] {
  if (!lines.some((line) => isSame(line, added))) return [...lines, { ...added, quantity: Math.min(added.quantity, MAX_QUANTITY) }]
  return lines.map((line) => (isSame(line, added) ? { ...line, quantity: Math.min(line.quantity + added.quantity, MAX_QUANTITY) } : line))
}

/** Misafir sepetini hesaptaki sepete ekler (giriş anında çağrılır). */
export function mergeLines(account: CartLine[], guest: CartLine[]): CartLine[] {
  return guest.reduce(addLine, account)
}

/** Satırları güncel ürün bilgisiyle birleştirir; artık satılmayan ürünleri atlar, adedi stokla sınırlar. */
export function resolveItems(lines: CartLine[], products: Map<string, Product>): CartItem[] {
  return lines.flatMap((line) => {
    const product = products.get(line.productId)
    const variant = product?.variants.find((v) => v.id === line.variantId)
    if (!product || !variant || variant.stock < 1) return []
    return [{ ...line, quantity: Math.min(line.quantity, variant.stock), product, variant }]
  })
}

const round = (value: number) => Math.round(value * 100) / 100

export function calculateTotals(items: CartItem[], coupon: Coupon | null, shipping: ShippingMethod | null): OrderTotals {
  const subtotal = round(items.reduce((sum, item) => sum + item.variant.price * item.quantity, 0))
  const discount = coupon && subtotal >= coupon.minTotal ? round((subtotal * coupon.percent) / 100) : 0
  const shippingPrice = shipping?.price ?? 0
  return { subtotal, discount, shipping: shippingPrice, total: round(subtotal - discount + shippingPrice) }
}
