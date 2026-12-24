/**
 * Test kullanıcısını, profilini ve örnek siparişini Firebase'e yazar.
 * .env içindeki projeye (veya emülatöre) bağlanır. Çalıştırma: npm run seed
 */
import { createFirebaseBackend } from '../services/firebaseBackend'
import { createSampleOrder, sampleProfile, TEST_USER } from '../utils/sampleUser'

const useEmulator = process.env.NUXT_PUBLIC_FIREBASE_USE_EMULATOR === 'true'
const apiKey = process.env.NUXT_PUBLIC_FIREBASE_API_KEY || (useEmulator ? 'demo-key' : '')
if (!apiKey) {
  console.error('Önce .env dosyasında Firebase bilgilerini doldurun veya NUXT_PUBLIC_FIREBASE_USE_EMULATOR=true yapın.')
  process.exit(1)
}

const backend = createFirebaseBackend(
  { apiKey, projectId: process.env.NUXT_PUBLIC_FIREBASE_PROJECT_ID || 'demo-prisma', authDomain: process.env.NUXT_PUBLIC_FIREBASE_AUTH_DOMAIN },
  useEmulator,
)

const { email, password } = TEST_USER
const user = await backend.signUp(email, password).catch(() => backend.signIn(email, password))
await backend.setDocument('users', user.uid, sampleProfile(user.uid))

const existing = await backend.findDocuments('orders', 'uid', user.uid)
if (!existing.length) {
  // Güvenlik kuralları yeni siparişi yalnızca "preparing" durumuyla kabul eder.
  const order = { ...createSampleOrder(user.uid), status: 'preparing' as const }
  await backend.setDocument('orders', order.id, order)
}
console.log(`Test kullanıcısı hazır: ${email}`)
process.exit(0)
