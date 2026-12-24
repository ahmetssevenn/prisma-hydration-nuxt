/** Test kullanıcısı ve örnek siparişi. Hem `npm run seed` hem de demo modu bunu kullanır. */
import type { AddressInput, Order, UserProfile } from '~/types'

/** Gerçek bir hesap değildir; yalnızca bu projenin test ortamında oluşturulur. */
export const TEST_USER = { email: 'test@prisma.test', password: 'Test1234' }

const SAMPLE_ADDRESS: AddressInput = {
  title: 'Ev',
  fullName: 'Test Kullanıcı',
  phone: '05550000000',
  city: 'İstanbul',
  district: 'Kadıköy',
  line: 'Örnek Mahallesi, Deneme Sokak No: 1',
  zip: '34710',
}

export function sampleProfile(uid: string): UserProfile {
  return { uid, email: TEST_USER.email, firstName: 'Test', lastName: 'Kullanıcı', phone: '05550000000', createdAt: '2026-11-01T09:00:00.000Z' }
}

export function createSampleOrder(uid: string): Order {
  return {
    id: `PR-ORNEK-${uid.slice(0, 6).toUpperCase()}`,
    uid,
    createdAt: '2026-11-20T10:30:00.000Z',
    status: 'delivered',
    items: [
      {
        productId: 'p001',
        slug: 'prisma-hydration-cilek-karpuz-500-ml',
        name: 'Prisma Hydration Çilek Karpuz 500 ml',
        variantLabel: '1 Adet',
        image: '/images/products/prisma-hydration-cilek-karpuz-500-ml-1.svg',
        unitPrice: 249,
        quantity: 2,
      },
    ],
    address: SAMPLE_ADDRESS,
    shippingMethod: 'Standart Kargo',
    cardLast4: '0000',
    totals: { subtotal: 498, discount: 0, shipping: 0, total: 498 },
  }
}
