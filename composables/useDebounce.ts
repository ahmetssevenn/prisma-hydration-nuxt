import type { Ref } from 'vue'

/** Kaynağı, değişiklikler `delay` ms boyunca durunca güncellenen bir ref olarak döner. */
export function useDebounce<T>(source: Ref<T>, delay = 300): Readonly<Ref<T>> {
  const debounced = shallowRef(source.value)
  let timer: ReturnType<typeof setTimeout> | undefined

  watch(source, (value) => {
    clearTimeout(timer)
    timer = setTimeout(() => (debounced.value = value), delay)
  })
  onScopeDispose(() => clearTimeout(timer))
  return debounced
}
