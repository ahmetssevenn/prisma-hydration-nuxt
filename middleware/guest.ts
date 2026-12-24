/** Yalnızca misafirler: giriş yapmış kullanıcı giriş/kayıt sayfalarını görmez. */
export default defineNuxtRouteMiddleware(async () => {
  if (import.meta.server) return
  const auth = useAuthStore()
  await auth.init()
  if (auth.isLoggedIn) return navigateTo('/hesabim')
})
