/** localStorage okuma/yazma. Gizli sekmede veya bozuk veride hata fırlatmak yerine yedek değere döner. */
export function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function writeStorage(key: string, value: object | boolean): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Depolama kapalıysa veri yalnızca bu oturumda yaşar.
  }
}
