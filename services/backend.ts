import type { AuthUser, CollectionMap, CollectionName } from '~/types'

/**
 * Kullanıcı verisinin geçtiği tek kapı. İki uygulaması vardır:
 *  - firebaseBackend: Firebase Authentication + Cloud Firestore
 *  - demoBackend: .env doldurulmamışsa kullanılan, yalnızca bu tarayıcıda saklayan yedek
 * Store'lar hangisinin çalıştığını bilmez.
 */
export interface UserBackend {
  readonly kind: 'firebase' | 'demo'

  /** Oturum değiştikçe çağrılır; ilk çağrı mevcut oturumu bildirir. */
  onAuthChange(callback: (user: AuthUser | null) => void): void
  signUp(email: string, password: string): Promise<AuthUser>
  signIn(email: string, password: string): Promise<AuthUser>
  signOut(): Promise<void>
  sendPasswordReset(email: string): Promise<void>

  getDocument<C extends CollectionName>(collection: C, id: string): Promise<CollectionMap[C] | null>
  setDocument<C extends CollectionName>(collection: C, id: string, data: CollectionMap[C]): Promise<void>
  removeDocument(collection: CollectionName, id: string): Promise<void>
  /** Alanı verilen değere eşit olan belgeler */
  findDocuments<C extends CollectionName>(collection: C, field: keyof CollectionMap[C] & string, value: string): Promise<CollectionMap[C][]>
}

/** Kullanıcıya doğrudan gösterilebilecek Türkçe mesaj taşıyan hata */
export class BackendError extends Error {}
