/** Kısa bildirimler. ToastStack organizması gösterir. */
export function useToast() {
  const ui = useUiStore()
  return {
    success: (text: string) => ui.addToast('success', text),
    error: (text: string) => ui.addToast('error', text),
    info: (text: string) => ui.addToast('info', text),
  }
}
