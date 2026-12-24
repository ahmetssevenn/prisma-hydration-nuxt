import type { AuthUser, UserProfile } from '~/types'

export interface RegisterInput {
  firstName: string
  lastName: string
  email: string
  password: string
  marketingConsent: boolean
}

export const useAuthStore = defineStore('auth', () => {
  const { $backend } = useNuxtApp()
  const user = ref<AuthUser | null>(null)
  const profile = ref<UserProfile | null>(null)
  const isDemo = ref(false)
  const isLoggedIn = computed(() => user.value !== null)
  let ready: Promise<void> | undefined

  async function loadProfile(uid: string) {
    profile.value = await (await $backend()).getDocument('users', uid)
  }

  /** Oturumu bir kez başlatır; ilk oturum bilgisi gelince tamamlanır. Tekrar çağrılabilir. */
  function init(): Promise<void> {
    ready ??= $backend().then(
      (backend) =>
        new Promise<void>((resolve) => {
          isDemo.value = backend.kind === 'demo'
          backend.onAuthChange((current) => {
            user.value = current
            if (!current) profile.value = null
            resolve()
          })
        }),
    )
    return ready
  }

  async function signIn(email: string, password: string) {
    user.value = await (await $backend()).signIn(email, password)
  }

  async function register(input: RegisterInput) {
    const backend = await $backend()
    const created = await backend.signUp(input.email, input.password)
    const newProfile: UserProfile = {
      uid: created.uid,
      email: created.email,
      firstName: input.firstName,
      lastName: input.lastName,
      phone: '',
      marketingConsent: input.marketingConsent,
      createdAt: new Date().toISOString(),
    }
    await backend.setDocument('users', created.uid, newProfile)
    profile.value = newProfile
    user.value = created
  }

  async function updateProfile(changes: Pick<UserProfile, 'firstName' | 'lastName' | 'phone'>) {
    if (!user.value) return
    const base: UserProfile = profile.value ?? { ...user.value, firstName: '', lastName: '', phone: '', createdAt: new Date().toISOString() }
    const next = { ...base, ...changes }
    await (await $backend()).setDocument('users', next.uid, next)
    profile.value = next
  }

  async function signOut() {
    await (await $backend()).signOut()
    user.value = null
    profile.value = null
  }

  async function resetPassword(email: string) {
    await (await $backend()).sendPasswordReset(email)
  }

  return { user, profile, isDemo, isLoggedIn, init, loadProfile, signIn, register, updateProfile, signOut, resetPassword }
})
