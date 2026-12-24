# AGENTS.md

Bu depoda çalışan yapay zekâ araçları ve geliştiriciler için kurallar. `tests/architecture.test.ts` bunların bir kısmını otomatik denetler.

## Yığın

Nuxt 3, Vue 3 (`<script setup lang="ts">`), TypeScript strict, Pinia, Express 5, Firebase Auth + Firestore, Vitest. UI kütüphanesi ve CSS çatısı kullanılmaz.

## Atomic Design

Bağımlılık yalnızca yukarı doğrudur: atom → molekül → organizma → şablon → sayfa.

| Katman | Yapabilir | Yapamaz |
| --- | --- | --- |
| `components/atoms` | prop, emit, slot | başka proje bileşeni, store, API |
| `components/molecules` | atom ve molekül kullanmak | organizma, store, API |
| `components/organisms` | store ve composable kullanmak | sayfa verisini `useAsyncData` ile çekmek |
| `layouts` | bileşenleri yerleştirmek | veri çekmek |
| `pages` | `useAsyncData` ile veri çekmek, SEO | uzun iş mantığı (composable'a taşınır) |

## İsimlendirme

- Atomlar `Base` ile başlar (`BaseButton`) ya da tek işi anlatır (`PriceText`).
- Composable `useX`, store `useXStore`, dosya adı store kimliğiyle aynıdır.
- Rotalar Türkçe ve ASCII'dir (`/siparis-takip`); kod İngilizce, yorum ve arayüz metni Türkçedir.
- CSS sınıfları BEM'dir ve `scoped` yazılır; ortak değerler `assets/styles` içindeki değişkenlerden gelir.
- Commit iletisi Türkçe, emir kipinde ve tek konuludur.

## TypeScript

- `any`, `@ts-ignore` ve `@ts-expect-error` yasaktır.
- Paylaşılan tipler `types/` içindedir ve `~/types` üzerinden alınır.
- API yanıtları `ApiResponse<T>` veya `PaginatedResponse<T>` zarfını kullanır.

## Veri kuralları

- Katalog yalnızca `useApi()` ile okunur. Kullanıcı verisi yalnızca `services/backend.ts` arayüzünden geçer; bileşen veya sayfa Firebase'i doğrudan çağırmaz.
- Yeni `UserBackend` işlevi hem `firebaseBackend` hem `demoBackend` içine yazılır.
- Yeni Firestore koleksiyonu `CollectionMap`, `firestore.rules` ve `tests/rules` ile birlikte eklenir.
- Sepette fiyat saklanmaz. Kart numarası store'a, loga veya Firestore'a yazılmaz.
- Veri çeken her sayfada yükleme, hata ve boş durum bulunur.
- Yeni sayfa için `nuxt.config.ts` render kuralı ve README tablosu güncellenir.

## Yapılmaması gerekenler

- `.env`, API anahtarı veya kişisel veri eklemek.
- Hedef sitenin logo, fotoğraf ya da metinlerini kopyalamak; API'sine otomatik istek atmak.
- `server-api/data` ve `public/images` içeriğini elle değiştirmek (kaynak `scripts/`, komut `npm run data`).
- `window`, `localStorage`, `Date.now()` veya `Math.random()` sonucunu SSR sırasında ekrana basmak (hidrasyon uyuşmazlığı).
- Sormadan yeni bağımlılık eklemek.

## Bitirmeden önce

```bash
npm run typecheck && npm test && npm run build
```

`firestore.rules` değiştiyse ayrıca `npm run emulators` ve `npm run test:rules`.
