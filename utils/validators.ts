/** Form doğrulayıcıları: geçerliyse null, değilse Türkçe hata mesajı döner. */
export type Validator = (value: string) => string | null

const digits = (value: string) => value.replace(/\D/g, '')

export const required =
  (label: string): Validator =>
  (value) =>
    value.trim() ? null : `${label} zorunludur.`

export const minLength =
  (label: string, length: number): Validator =>
  (value) =>
    value.trim().length >= length ? null : `${label} en az ${length} karakter olmalı.`

export const email: Validator = (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ? null : 'Geçerli bir e-posta adresi girin.')

/** Türkiye cep telefonu: 05XXXXXXXXX */
export const phone: Validator = (value) => (/^05\d{9}$/.test(digits(value)) ? null : 'Telefonu 05XX XXX XX XX biçiminde girin.')

export const zipCode: Validator = (value) => (/^\d{5}$/.test(value.trim()) ? null : 'Posta kodu 5 haneli olmalı.')

export const password: Validator = (value) =>
  value.length >= 8 && /\p{L}/u.test(value) && /\d/.test(value) ? null : 'Şifre en az 8 karakter olmalı, harf ve rakam içermeli.'

/** Kart numarası: 16 hane ve Luhn denetimi */
export const cardNumber: Validator = (value) => {
  const number = digits(value)
  if (number.length !== 16) return 'Kart numarası 16 haneli olmalı.'
  const sum = [...number].reduce((total, digit, index) => {
    const doubled = index % 2 === 0 ? Number(digit) * 2 : Number(digit)
    return total + (doubled > 9 ? doubled - 9 : doubled)
  }, 0)
  return sum % 10 === 0 ? null : 'Kart numarası geçersiz.'
}

/** Son kullanma tarihi: AA/YY, içinde bulunulan ay dahil geçerlidir */
export function cardExpiry(value: string, now = new Date()): string | null {
  const match = /^(0[1-9]|1[0-2])\/(\d{2})$/.exec(value.trim())
  if (!match) return 'Tarihi AA/YY biçiminde girin.'
  const firstInvalidDay = new Date(2000 + Number(match[2]), Number(match[1]), 1)
  return firstInvalidDay > now ? null : 'Kartın süresi dolmuş.'
}

export const cardCvv: Validator = (value) => (/^\d{3}$/.test(value) ? null : 'CVV 3 haneli olmalı.')
