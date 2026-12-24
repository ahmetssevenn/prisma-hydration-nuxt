import type { MaybeRefOrGetter, Ref } from 'vue'

interface CarouselOptions<T> {
  items: MaybeRefOrGetter<T[]>
  /** Aynı anda görünen slayt sayısı */
  perView?: MaybeRefOrGetter<number>
  /** Bir adımda kayan slayt sayısı */
  scroll?: MaybeRefOrGetter<number>
  /** Otomatik geçiş aralığı (ms); 0 kapalı */
  autoplay?: number
  speed?: number
  /** Verilirse slayt genişliği piksel olarak yukarı yuvarlanır */
  viewport?: Ref<HTMLElement | null>
}

export interface CarouselSlide<T> {
  item: T
  index: number
  key: string
  clone: boolean
}

/**
 * Sonsuz döngülü slider mantığı (ana slider, ürün şeridi, duyuru çubuğu ve bannerlar paylaşır).
 * Listenin başına ve sonuna kopya slaytlar eklenir; son slayttan kopyaya kayılır, animasyon
 * bitince fark edilmeden gerçek slayta atlanır.
 */
export function useCarousel<T>({ items, perView = 1, scroll = 1, autoplay = 0, speed = 500, viewport }: CarouselOptions<T>) {
  const count = computed(() => toValue(items).length)
  const visible = computed(() => Math.max(1, toValue(perView)))
  const step = computed(() => Math.max(1, Math.min(toValue(scroll), visible.value)))
  const enabled = computed(() => count.value > visible.value)
  const cloneCount = computed(() => (enabled.value ? visible.value + step.value - 1 : 0))

  const position = ref(cloneCount.value)
  const animate = ref(true)
  const isPaused = ref(false)
  let isMoving = false
  let moveId = 0
  let timer: ReturnType<typeof setInterval> | undefined

  const slides = computed<CarouselSlide<T>[]>(() => {
    const list = toValue(items).map((item, index) => ({ item, index, key: `s-${index}`, clone: false }))
    if (!enabled.value) return list
    const n = cloneCount.value
    const head = list.slice(-n).map((slide) => ({ ...slide, key: `h-${slide.index}`, clone: true }))
    const tail = list.slice(0, n).map((slide) => ({ ...slide, key: `t-${slide.index}`, clone: true }))
    return [...head, ...list, ...tail]
  })

  const activeIndex = computed(() => {
    if (!enabled.value) return 0
    const index = position.value - cloneCount.value
    return ((index % count.value) + count.value) % count.value
  })
  const dotCount = computed(() => (enabled.value ? Math.ceil(count.value / step.value) : 0))
  const activeDot = computed(() => Math.floor(activeIndex.value / step.value))

  /** Ekranda görünen slaytlar; diğerleri klavye ve ekran okuyucudan gizlenir */
  const isVisible = (order: number) => !enabled.value || (order >= position.value && order < position.value + visible.value)

  const viewportWidth = ref(0)
  const slideWidth = computed(() => (viewportWidth.value ? `${Math.ceil(viewportWidth.value / visible.value)}px` : `${100 / visible.value}%`))
  const trackStyle = computed(() => ({
    transform: `translate3d(calc(${slideWidth.value} * -${position.value}), 0, 0)`,
    transition: animate.value ? `transform ${speed}ms ease` : 'none',
  }))
  const slideStyle = computed(() => ({ flex: `0 0 ${slideWidth.value}`, maxWidth: slideWidth.value }))

  function finish(id: number) {
    if (!isMoving || id !== moveId) return
    isMoving = false
    const first = cloneCount.value
    const end = count.value + first
    if (position.value < end && position.value >= first) return
    animate.value = false
    position.value += position.value >= end ? -count.value : count.value
    requestAnimationFrame(() => requestAnimationFrame(() => (animate.value = true)))
  }

  function move(delta: number) {
    if (!enabled.value || isMoving) return
    isMoving = true
    animate.value = true
    position.value += delta
    const id = ++moveId
    // transitionend arka plandaki sekmede tetiklenmeyebilir; zamanlayıcı yedektir.
    setTimeout(() => finish(id), speed + 50)
  }

  function onTransitionEnd(event: TransitionEvent) {
    // İçerideki görsel yakınlaştırma animasyonlarını yok say
    if (event.target === event.currentTarget) finish(moveId)
  }

  function stop() {
    clearInterval(timer)
  }
  function start() {
    stop()
    if (autoplay <= 0 || !enabled.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    timer = setInterval(() => {
      if (!isPaused.value && !document.hidden) move(step.value)
    }, autoplay)
  }

  function next() {
    move(step.value)
    start()
  }
  function prev() {
    move(-step.value)
    start()
  }
  function goToDot(dot: number) {
    if (!enabled.value) return
    animate.value = true
    position.value = dot * step.value + cloneCount.value
    start()
  }
  const pause = () => (isPaused.value = true)
  const resume = () => (isPaused.value = false)

  let startX: number | null = null
  const swipe = {
    touchstart: (event: TouchEvent) => {
      startX = event.touches[0]?.clientX ?? null
    },
    touchend: (event: TouchEvent) => {
      const endX = event.changedTouches[0]?.clientX
      if (startX !== null && endX !== undefined && Math.abs(endX - startX) > 40) {
        if (endX < startX) next()
        else prev()
      }
      startX = null
    },
  }

  // Görünen slayt sayısı değişince başa dön
  watch([visible, count, step], () => {
    animate.value = false
    position.value = cloneCount.value
    requestAnimationFrame(() => (animate.value = true))
    start()
  })

  let observer: ResizeObserver | undefined
  onMounted(() => {
    start()
    if (!viewport?.value) return
    observer = new ResizeObserver(([entry]) => (viewportWidth.value = entry?.contentRect.width ?? 0))
    observer.observe(viewport.value)
  })
  onBeforeUnmount(() => {
    stop()
    observer?.disconnect()
  })

  return { slides, activeIndex, dotCount, activeDot, enabled, isVisible, trackStyle, slideStyle, next, prev, goToDot, pause, resume, swipe, onTransitionEnd }
}
