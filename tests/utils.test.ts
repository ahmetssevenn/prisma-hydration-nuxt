import { describe, expect, it } from 'vitest'
import products from '~/server-api/data/products.json'
import type { CartItem, Product } from '~/types'
import { addLine, calculateTotals, MAX_QUANTITY, mergeLines, resolveItems } from '~/utils/cart'
import { discountPercent, formatDate, formatPrice, slugify } from '~/utils/format'
import { cardExpiry, cardNumber, email, password, phone } from '~/utils/validators'

const line = (productId: string, quantity: number) => ({ productId, variantId: 'v1', quantity })

describe('sepet', () => {
  it('aynı satırın adedini artırır ve üst sınırı aşmaz', () => {
    expect(addLine([line('a', 1)], line('a', 2))).toEqual([line('a', 3)])
    expect(addLine([line('a', 19)], line('a', 5))[0]?.quantity).toBe(MAX_QUANTITY)
  })

  it('misafir sepetini hesap sepetiyle birleştirir', () => {
    expect(mergeLines([line('a', 1)], [line('a', 1), line('b', 2)])).toEqual([line('a', 2), line('b', 2)])
  })

  it('satılmayan ürünü atlar, adedi stokla sınırlar', () => {
    const product = (products as Product[]).find((p) => p.variants[0] && p.variants[0].stock > 0)!
    const variant = product.variants[0]!
    const items = resolveItems(
      [{ productId: product.id, variantId: variant.id, quantity: 9999 }, line('yok', 1)],
      new Map([[product.id, product]]),
    )
    expect(items).toHaveLength(1)
    expect(items[0]?.quantity).toBe(variant.stock)
  })

  it('kuponu yalnızca alt tutar aşılınca uygular', () => {
    const items = [{ quantity: 2, variant: { price: 100 } }] as CartItem[]
    const coupon = { code: 'X', percent: 10, minTotal: 200, description: '' }
    expect(calculateTotals(items, coupon, null)).toEqual({ subtotal: 200, discount: 20, shipping: 0, total: 180 })
    expect(calculateTotals(items, { ...coupon, minTotal: 201 }, null).discount).toBe(0)
  })
})

describe('biçimlendirme', () => {
  it('fiyat, indirim, tarih ve slug', () => {
    expect(formatPrice(249)).toBe('249 ₺')
    expect(formatPrice(1249.9)).toBe('1.249,90 ₺')
    expect(discountPercent(739, 699)).toBe(5)
    expect(discountPercent(100, 100)).toBe(0)
    // UTC'de 1 Mayıs, İstanbul'da 2 Mayıs
    expect(formatDate('2026-05-01T22:00:00Z')).toBe('2 Mayıs 2026')
    expect(slugify('Buz Çileği 500 ml')).toBe('buz-cilegi-500-ml')
  })
})

describe('doğrulama', () => {
  it('geçerli değerde null, geçersizde mesaj döner', () => {
    expect(email('a@b.com')).toBeNull()
    expect(email('a@b')).not.toBeNull()
    expect(phone('0532 123 45 67')).toBeNull()
    expect(phone('123')).not.toBeNull()
    expect(password('kisa1')).not.toBeNull()
    expect(cardNumber('4242 4242 4242 4242')).toBeNull()
    expect(cardNumber('4242 4242 4242 4241')).not.toBeNull()
    expect(cardExpiry('01/20')).not.toBeNull()
  })
})
