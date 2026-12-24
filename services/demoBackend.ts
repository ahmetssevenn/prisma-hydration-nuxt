/**
 * Firebase yapılandırılmadığında kullanılan yedek: aynı arayüzü localStorage ile sağlar.
 * Yalnızca projenin hesap açmadan denenebilmesi içindir; güvenli değildir ve üretimde kullanılmaz.
 */
import type { AuthUser, CollectionMap, CollectionName } from '~/types'
import { createSampleOrder, sampleProfile, TEST_USER } from '~/utils/sampleUser'
import { BackendError } from './backend'
import type { UserBackend } from './backend'

const PREFIX = 'prisma-demo'

interface DemoAccount extends AuthUser {
  passwordHash: string
}

function read<T>(key: string, fallback: T): T {
  const raw = localStorage.getItem(`${PREFIX}:${key}`)
  return raw ? (JSON.parse(raw) as T) : fallback
}
const write = (key: string, value: object | null) => localStorage.setItem(`${PREFIX}:${key}`, JSON.stringify(value))

async function hash(text: string): Promise<string> {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text))
  return Array.from(new Uint8Array(bytes), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

export async function createDemoBackend(): Promise<UserBackend> {
  type Documents<C extends CollectionName> = Record<string, CollectionMap[C]>
  const load = <C extends CollectionName>(name: C) => read<Documents<C>>(name, {})
  const loadAccounts = () => read<DemoAccount[]>('accounts', [])

  // İlk açılışta test kullanıcısı ve örnek siparişi hazırla
  if (!loadAccounts().length) {
    const uid = 'demo-test-user'
    write('accounts', [{ uid, email: TEST_USER.email, passwordHash: await hash(TEST_USER.password) }])
    write('users', { [uid]: sampleProfile(uid) })
    const order = createSampleOrder(uid)
    write('orders', { [order.id]: order })
  }

  let notify: (user: AuthUser | null) => void = () => {}
  function setSession(user: AuthUser | null) {
    write('session', user)
    notify(user)
  }

  return {
    kind: 'demo',

    onAuthChange(callback) {
      notify = callback
      callback(read<AuthUser | null>('session', null))
    },
    async signUp(email, password) {
      const accounts = loadAccounts()
      if (accounts.some((a) => a.email === email)) throw new BackendError('Bu e-posta adresiyle açılmış bir hesap var.')
      const user: AuthUser = { uid: crypto.randomUUID(), email }
      write('accounts', [...accounts, { ...user, passwordHash: await hash(password) }])
      setSession(user)
      return user
    },
    async signIn(email, password) {
      const passwordHash = await hash(password)
      const account = loadAccounts().find((a) => a.email === email && a.passwordHash === passwordHash)
      if (!account) throw new BackendError('E-posta veya şifre hatalı.')
      const user: AuthUser = { uid: account.uid, email: account.email }
      setSession(user)
      return user
    },
    async signOut() {
      setSession(null)
    },
    async sendPasswordReset() {
      throw new BackendError('Demo modunda e-posta gönderilemez. Bu adım için Firebase yapılandırması gerekir.')
    },

    async getDocument(name, id) {
      return load(name)[id] ?? null
    },
    async setDocument(name, id, data) {
      write(name, { ...load(name), [id]: data })
    },
    async removeDocument(name, id) {
      const { [id]: _removed, ...rest } = load(name)
      write(name, rest)
    },
    async findDocuments(name, field, value) {
      return Object.values(load(name)).filter((item) => item[field] === value)
    },
  }
}
