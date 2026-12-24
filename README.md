# PRISMA: e-ticaret ön yüz klonu

Web Programlama dönem projesi. **Hedef site:** [drinkprimeturkey.com](https://drinkprimeturkey.com)

**Neden bu site?** Kampanya şeritleri, slider'lar, mozaik galeri, yan filtreli listeleme ve ürün detayı gibi e-ticaretin temel arayüz öğelerini sade bir tasarımda topluyor. Ölçülerini ve düzenini incelemek kolay.

**Hedeften bilinçli farklar**

- Logo, fotoğraf ve metinler kopyalanmadı. Yerlerinde kurgusal PRISMA markası ve `scripts/artwork.ts` ile çizilen özgün SVG görseller var.
- Hedef sitede 10 ürün ve 1 kategori bulunuyor. Proje şartı için veri 114 ürün, 10 kategori ve 8 markaya çıkarıldı; marka, kampanya, favori ve hesap sayfaları aynı tasarım diliyle eklendi.

## Kurulum

Gerekenler: Node.js 22.12 veya üzeri.

```bash
npm install
npm run dev:all
```

- Site: http://localhost:3000
- API: http://localhost:3001/api/health

Kapı 3000 veya 3001 doluysa komut uyarıp durur; site büyük olasılıkla başka bir terminalde açıktır.

`.env` olmadan site **demo modunda** açılır: hesap, sepet ve siparişler yalnızca o tarayıcıda saklanır. Giriş sayfasındaki "Test kullanıcısını doldur" düğmesi test hesabını yazar (bilgiler: `utils/sampleUser.ts`).

### Firebase ile çalıştırma

1. Firebase Console'da proje açın; Authentication > E-posta/Şifre ve Cloud Firestore'u etkinleştirin.
2. `firestore.rules` içeriğini Firestore > Rules bölümüne yapıştırıp yayımlayın.
3. `.env.example` dosyasını `.env` adıyla kopyalayıp web uygulaması bilgilerini doldurun.
4. `npm run seed` ile test kullanıcısını ve örnek siparişi oluşturun, sonra `npm run dev:all`.

**Yerel emülatör** (Firebase hesabı gerekmez, Java 17+ gerekir): `.env` içinde `NUXT_PUBLIC_FIREBASE_USE_EMULATOR=true` yapın; `npm run emulators`, ardından başka bir terminalde `npm run seed` ve `npm run dev:all`.

### Komutlar

| Komut | İşi |
| --- | --- |
| `npm run dev:all` | API ve siteyi birlikte başlatır |
| `npm run build` / `npm run preview` | Üretim derlemesi / çalıştırma (API için ayrıca `npm run api:start`) |
| `npm run generate` | Statik çıktı |
| `npm run typecheck` | TypeScript denetimi |
| `npm test` | API, yardımcı fonksiyon ve mimari kural testleri |
| `npm run test:rules` | Firestore kuralları (emülatör açık olmalı) |
| `npm run data` | Ürün verisini ve görselleri yeniden üretir |

`nuxt generate` yalnızca SSG sayfalarını HTML'e çevirir. SSR sayfaları sunucu ister; tam site için `build` kullanılır.

## Klasör yapısı

```
components/atoms      19 temel öğe (BaseButton, BaseInput…)
components/molecules  29 küçük birleşim, yalnızca prop/emit
components/organisms  32 bölüm, store ve composable kullanabilir
layouts               default, auth, checkout, account
pages                 rotalar
stores                auth, cart, favorites, catalog, ui, checkout (Pinia)
composables           14 ortak mantık (useApi, useProductListing…)
middleware            auth, guest, cart-not-empty, checkout-step
services              kullanıcı verisi: firebaseBackend / demoBackend
server-api            Express API ve JSON verisi
types                 ortak TypeScript tipleri
utils                 saf fonksiyonlar ve sabit içerik
scripts               veri/görsel üretimi, Firebase seed
tests                 Vitest
```

Veri akışı: katalog (ürün, kategori, marka, kampanya, kupon) Express'ten; kullanıcıya özel veri (`users`, `carts`, `favorites`, `addresses`, `orders`, `reviews`) Firebase'den gelir.

## Sayfalar ve render yöntemleri

| Yöntem | Sayfalar | Neden |
| --- | --- | --- |
| **SSR** (9) | `/`, `/tum-urunler`, `/kategori/[slug]`, `/urun/[slug]`, `/arama`, `/markalar`, `/marka/[slug]`, `/kampanyalar`, `/kampanyalar/[slug]` | Fiyat ve stok güncel, içerik arama motoruna açık olmalı |
| **SSG** (11) | `/hakkimizda`, `/takim-sporcular`, `/sss`, `/iletisim`, `/gizlilik-politikasi`, `/iade-kosullari`, `/kullanim-kosullari`, `/uyelik-sozlesmesi`, `/mesafeli-satis-sozlesmesi`, `/kvkk-aydinlatma-metni`, `/ticari-elektronik-ileti-onayi` | İçerik değişmiyor, derlemede bir kez üretilmesi yeterli |
| **CSR** (15) | `/sepet`, `/odeme/adres`, `/odeme/kargo`, `/odeme/kart`, `/siparis-onayi/[id]`, `/siparis-takip`, `/giris`, `/kayit`, `/sifre-sifirlama`, `/hesabim`, `/hesabim/siparisler`, `/hesabim/siparisler/[id]`, `/hesabim/adresler`, `/hesabim/favoriler`, `/hesabim/yorumlar` | Kişiye özel; oturum tarayıcıda, arama motoruna gerek yok |

Kurallar `nuxt.config.ts` > `routeRules` içindedir. 404 ve genel hata için `error.vue` kullanılır.

## API uçları

`GET /api` altında: `health`, `products` (filtre, sıralama, sayfalama), `products/best-sellers`, `products/:slug`, `products/:slug/related`, `products/:slug/reviews` (sayfalama), `categories`, `categories/:slug`, `brands`, `brands/:slug`, `campaigns`, `campaigns/:slug`, `banners`, `shipping-methods`, `coupons/:code`, `search` (filtre, sıralama, sayfalama), `suggestions`.

Denemek için kuponlar: `PRISMA10`, `TAKIM15` (1.500 ₺ üzeri).

## Bilinen eksikler

- Ödeme, iletişim formu, bülten ve "stoğa gelince haber ver" simülasyondur; kart bilgisi hiçbir yere gönderilmez.
- Sipariş tutarı tarayıcıda hesaplanıp Firestore'a yazılır. Güvenlik kuralları sahipliği denetler ama fiyatı doğrulamaz; gerçek bir mağazada siparişi sunucu oluşturmalıdır.
- Stok sipariş verilince düşmez, çünkü katalog salt okunur JSON'dan gelir.
- "Siparişim Nerede" hedef siteden farklı olarak giriş ister; kurallar başkasının siparişini okutmaz.
- Demo modu gerçek kimlik doğrulama değildir, yalnızca denemek içindir.
- Dil seçeneği ve karanlık tema yoktur; Lighthouse ölçülmemiştir.
