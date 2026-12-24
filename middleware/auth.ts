/** Giriş şart: misafiri giriş sayfasına yollar, girişten sonra geri dönebilmesi için adresi taşır. */
export default defineNuxtRouteMiddleware(async (to) => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.init()
  if (!auth.isLoggedIn) return navigateTo({ path: '/giris', query: { devam: to.fullPath } })
})
