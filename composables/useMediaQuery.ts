/**
 * CSS medya sorgusunun sonucunu reaktif döner. Sunucuda ekran genişliği bilinmediği için
 * değer her zaman false başlar ve mount sonrası güncellenir (hidrasyon uyuşmazlığı olmaz).
 */
export function useMediaQuery(query: string) {
  const matches = ref(false)
  let list: MediaQueryList | undefined
  const update = () => (matches.value = list?.matches ?? false)

  onMounted(() => {
    list = window.matchMedia(query)
    list.addEventListener('change', update)
    update()
  })
  onBeforeUnmount(() => list?.removeEventListener('change', update))
  return matches
}

// Hedef sitede gözlemlenen kırılım noktaları
export const MOBILE = '(max-width: 650px)'
export const HERO_MOBILE = '(max-width: 699px)'
export const BELOW_LG = '(max-width: 1023px)'
