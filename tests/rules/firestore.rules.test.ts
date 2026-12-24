/**
 * Güvenlik kurallarını yerel Firebase emülatöründe dener.
 * Önce `npm run emulators`, sonra `npm run test:rules`.
 */
import { beforeAll, describe, expect, it } from 'vitest'

const PROJECT = 'demo-prisma'
const AUTH = 'http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:signUp?key=demo-key'
const DOCS = `http://127.0.0.1:8080/v1/projects/${PROJECT}/databases/(default)/documents`

interface Session {
  uid: string
  token: string
}
type Value = string | number | string[]

let ayse: Session
let baran: Session

async function signUp(name: string): Promise<Session> {
  const response = await fetch(AUTH, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: `${name}-${crypto.randomUUID()}@prisma.test`, password: crypto.randomUUID(), returnSecureToken: true }),
  })
  const body = (await response.json()) as { localId: string; idToken: string }
  return { uid: body.localId, token: body.idToken }
}

const encode = (value: Value): object => {
  if (Array.isArray(value)) return { arrayValue: { values: value.map(encode) } }
  return typeof value === 'number' ? { integerValue: String(value) } : { stringValue: value }
}
const headers = (user: Session | null) => (user ? { Authorization: `Bearer ${user.token}` } : undefined)

async function write(user: Session | null, path: string, data: Record<string, Value>) {
  const fields = Object.fromEntries(Object.entries(data).map(([key, value]) => [key, encode(value)]))
  return (await fetch(`${DOCS}/${path}`, { method: 'PATCH', headers: headers(user), body: JSON.stringify({ fields }) })).status
}
const read = async (user: Session | null, path: string) => (await fetch(`${DOCS}/${path}`, { headers: headers(user) })).status
const remove = async (user: Session | null, path: string) => (await fetch(`${DOCS}/${path}`, { method: 'DELETE', headers: headers(user) })).status

const OK = 200
const DENIED = 403

beforeAll(async () => {
  ;[ayse, baran] = await Promise.all([signUp('ayse'), signUp('baran')])
})

describe('Firestore güvenlik kuralları', () => {
  it.each(['users', 'carts', 'favorites'])('%s belgesine yalnızca sahibi erişir', async (name) => {
    const data = { uid: ayse.uid, lines: ['x'], productIds: ['p001'] }
    const path = `${name}/${ayse.uid}`
    expect(await write(ayse, path, data)).toBe(OK)
    expect(await read(ayse, path)).toBe(OK)
    expect(await read(baran, path)).toBe(DENIED)
    expect(await read(null, path)).toBe(DENIED)
    expect(await write(baran, path, data)).toBe(DENIED)
  })

  it('başkasının adına adres eklenemez, adresi okunamaz ve silinemez', async () => {
    const path = `addresses/${crypto.randomUUID()}`
    expect(await write(baran, path, { uid: ayse.uid })).toBe(DENIED)
    expect(await write(ayse, path, { uid: ayse.uid })).toBe(OK)
    expect(await read(baran, path)).toBe(DENIED)
    expect(await remove(baran, path)).toBe(DENIED)
    expect(await remove(ayse, path)).toBe(OK)
  })

  it('sipariş yalnızca "preparing" ile açılır, sonradan değiştirilemez', async () => {
    const id = crypto.randomUUID()
    const order = { id, uid: ayse.uid, items: ['p001'], status: 'preparing' }
    expect(await write(ayse, `orders/${id}`, { ...order, status: 'delivered' })).toBe(DENIED)
    expect(await write(ayse, `orders/${id}`, order)).toBe(OK)
    expect(await write(ayse, `orders/${id}`, { ...order, status: 'delivered' })).toBe(DENIED)
    expect(await remove(ayse, `orders/${id}`)).toBe(DENIED)
    expect(await read(baran, `orders/${id}`)).toBe(DENIED)
  })

  it('yorumu herkes okur, yalnızca sahibi geçerli puanla yazar', async () => {
    const path = `reviews/${crypto.randomUUID()}`
    const review = { uid: ayse.uid, rating: 5, text: 'Güzel' }
    expect(await write(null, path, review)).toBe(DENIED)
    expect(await write(ayse, path, { ...review, rating: 9 })).toBe(DENIED)
    expect(await write(ayse, path, review)).toBe(OK)
    expect(await read(null, path)).toBe(OK)
    expect(await write(baran, path, { ...review, uid: baran.uid })).toBe(DENIED)
  })
})
