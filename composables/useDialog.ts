import type { Ref } from 'vue'

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'

/**
 * Modal ve çekmecelerin ortak davranışı: Esc ile kapanma, odağı içeride tutma,
 * arka planın kaymasını engelleme, kapanınca odağı açan düğmeye geri verme.
 * Panel mount edilince (v-if ile açılınca) devreye girer.
 */
export function useDialog(root: Ref<HTMLElement | null>, close: () => void) {
  let opener: Element | null = null

  function onKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      close()
      return
    }
    if (event.key !== 'Tab' || !root.value) return
    const focusable = [...root.value.querySelectorAll<HTMLElement>(FOCUSABLE)]
    const first = focusable[0]
    const last = focusable.at(-1)
    if (event.shiftKey && (document.activeElement === first || document.activeElement === root.value)) {
      event.preventDefault()
      last?.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first?.focus()
    }
  }

  onMounted(() => {
    opener = document.activeElement
    document.body.classList.add('no-scroll')
    window.addEventListener('keydown', onKeydown)
    const target = root.value?.querySelector<HTMLElement>('[data-autofocus]') ?? root.value
    target?.focus()
  })
  onBeforeUnmount(() => {
    document.body.classList.remove('no-scroll')
    window.removeEventListener('keydown', onKeydown)
    if (opener instanceof HTMLElement) opener.focus()
  })
}
