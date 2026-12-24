import type { RegisterInput } from '~/stores/auth'

/** Oturum işlemleri: store çağrısı + bildirim + yönlendirme */
export function useAuth() {
  const auth = useAuthStore()
  const { user, profile, isLoggedIn, isDemo } = storeToRefs(auth)
  const toast = useToast()

  /** Giriş sayfasından önce gidilmek istenen adres. Yalnızca site içi yollar kabul edilir. */
  function redirectTarget(): string {
    const target = useRoute().query.devam
    return typeof target === 'string' && /^\/(?![/\\])/.test(target) ? target : '/hesabim'
  }

  async function login(email: string, password: string) {
    await auth.signIn(email, password)
    toast.success('Giriş yapıldı.')
  }

  async function register(input: RegisterInput) {
    await auth.register(input)
    toast.success('Hesabınız oluşturuldu.')
  }

  async function logout() {
    await auth.signOut()
    toast.info('Çıkış yapıldı.')
    await navigateTo('/')
  }

  return { user, profile, isLoggedIn, isDemo, login, register, logout, redirectTarget, resetPassword: auth.resetPassword, updateProfile: auth.updateProfile }
}
