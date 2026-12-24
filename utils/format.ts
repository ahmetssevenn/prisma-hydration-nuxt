/** Fiyatı "249 ₺" / "1.249,90 ₺" biçiminde yazar. */
export function formatPrice(value: number): string {
  const hasDecimals = Math.round(value * 100) % 100 !== 0
  const text = new Intl.NumberFormat('tr-TR', {
    minimumFractionDigits: hasDecimals ? 2 : 0,
    maximumFractionDigits: 2,
  }).format(value)
  return `${text} ₺`
}

/** İndirim yüzdesi: 739 → 699 için 5 döner. İndirim yoksa 0. */
export function discountPercent(listPrice: number, price: number): number {
  if (listPrice <= 0 || price >= listPrice) return 0
  return Math.round(((listPrice - price) / listPrice) * 100)
}

/**
 * ISO tarihi "2 Mayıs 2026" biçiminde yazar. Saat dilimi sabittir; aksi hâlde sunucu ile
 * tarayıcı farklı gün yazabilir ve hidrasyon uyuşmazlığı oluşur.
 */
export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('tr-TR', { dateStyle: 'long', timeZone: 'Europe/Istanbul' }).format(new Date(iso))
}

/** Arama için metni sadeleştirir: "ÇİLEK", "çilek" ve "cilek" aynı sonucu verir. */
export function normalizeSearch(text: string): string {
  return text
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
}

/** Metni URL parçasına çevirir: "Buz Çileği 500 ml" → "buz-cilegi-500-ml" */
export function slugify(text: string): string {
  return normalizeSearch(text)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}
