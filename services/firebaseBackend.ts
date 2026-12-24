import { FirebaseError, initializeApp } from 'firebase/app'
import type { FirebaseOptions } from 'firebase/app'
import {
  connectAuthEmulator,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import type { User } from 'firebase/auth'
import { collection, connectFirestoreEmulator, deleteDoc, disableNetwork, doc, enableNetwork, getDoc, getDocs, getFirestore, query, setDoc, where } from 'firebase/firestore'
import type { AuthUser, CollectionMap, CollectionName } from '~/types'
import { BackendError } from './backend'
import type { UserBackend } from './backend'

const MESSAGES: Record<string, string> = {
  'auth/email-already-in-use': 'Bu e-posta adresiyle açılmış bir hesap var.',
  'auth/invalid-credential': 'E-posta veya şifre hatalı.',
  'auth/user-not-found': 'E-posta veya şifre hatalı.',
  'auth/wrong-password': 'E-posta veya şifre hatalı.',
  'auth/weak-password': 'Şifre çok zayıf.',
  'auth/too-many-requests': 'Çok fazla deneme yapıldı. Biraz sonra tekrar deneyin.',
  'auth/network-request-failed': 'Firebase sunucusuna ulaşılamadı.',
  'permission-denied': 'Bu veriye erişim izniniz yok.',
  unavailable: 'Firebase sunucusuna ulaşılamadı.',
}

/** Firebase hata kodlarını Türkçe mesaja çevirir */
async function translated<T>(operation: Promise<T>): Promise<T> {
  try {
    return await operation
  } catch (error) {
    if (error instanceof FirebaseError) {
      throw new BackendError(MESSAGES[error.code] ?? `İşlem tamamlanamadı (${error.code}).`)
    }
    throw error
  }
}

const toAuthUser = (user: User): AuthUser => ({ uid: user.uid, email: user.email ?? '' })

export function createFirebaseBackend(options: FirebaseOptions, useEmulator: boolean): UserBackend {
  const app = initializeApp(options)
  const auth = getAuth(app)
  const firestore = getFirestore(app)
  auth.languageCode = 'tr'

  if (useEmulator) {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true })
    connectFirestoreEmulator(firestore, '127.0.0.1', 8080)
    // Emülatör HTTP/1.1 kullanır: tarayıcının geri tuşu için sakladığı eski sayfalar bağlantılarını
    // bırakmazsa altı bağlantı sınırı dolar ve yeni yazmalar bekler. Gerçek Firestore'da (HTTP/2) bu sorun yoktur.
    if (typeof window !== 'undefined') {
      window.addEventListener('pagehide', () => void disableNetwork(firestore))
      window.addEventListener('pageshow', (event) => event.persisted && void enableNetwork(firestore))
    }
  }

  return {
    kind: 'firebase',

    onAuthChange(callback) {
      onAuthStateChanged(auth, (user) => callback(user && toAuthUser(user)))
    },
    async signUp(email, password) {
      return toAuthUser((await translated(createUserWithEmailAndPassword(auth, email, password))).user)
    },
    async signIn(email, password) {
      return toAuthUser((await translated(signInWithEmailAndPassword(auth, email, password))).user)
    },
    signOut: () => translated(signOut(auth)),
    sendPasswordReset: (email) => translated(sendPasswordResetEmail(auth, email)),

    // Firestore belgelerin şemasını bilmez; tip, koleksiyon adına göre burada bir kez verilir.
    async getDocument<C extends CollectionName>(name: C, id: string) {
      const snapshot = await translated(getDoc(doc(firestore, name, id)))
      return snapshot.exists() ? (snapshot.data() as CollectionMap[C]) : null
    },
    setDocument: (name, id, data) => translated(setDoc(doc(firestore, name, id), data)),
    removeDocument: (name, id) => translated(deleteDoc(doc(firestore, name, id))),
    async findDocuments<C extends CollectionName>(name: C, field: keyof CollectionMap[C] & string, value: string) {
      const snapshot = await translated(getDocs(query(collection(firestore, name), where(field, '==', value))))
      return snapshot.docs.map((item) => item.data() as CollectionMap[C])
    },
  }
}
