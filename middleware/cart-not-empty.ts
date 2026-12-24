/** Ödeme adımlarına boş sepetle girilemez. */
export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  const cart = useCartStore()
  await cart.init()
  if (cart.isEmpty) return navigateTo('/sepet')
})
