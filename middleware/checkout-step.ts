/** Ödeme adımları sırayla geçilir: adres seçilmeden kargo, kargo seçilmeden ödeme açılmaz. */
export default defineNuxtRouteMiddleware((to) => {
  if (import.meta.server) return
  const checkout = useCheckoutStore()
  if (to.path === '/odeme') return navigateTo('/odeme/adres', { replace: true })
  if (to.path !== '/odeme/adres' && !checkout.address) return navigateTo('/odeme/adres')
  if (to.path === '/odeme/kart' && !checkout.shipping) return navigateTo('/odeme/kargo')
})
