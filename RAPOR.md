# Proje Raporu (taslak)

**Öğrenci:** _ad, numara_ · **Hedef site:** drinkprimeturkey.com · **Depo:** [github.com/ahmetssevenn/prisma-hydration-nuxt](https://github.com/ahmetssevenn/prisma-hydration-nuxt)

## 1. Amaç

Gerçek bir e-ticaret sitesinin arayüzünü ve alışveriş akışını Nuxt 3, TypeScript, Pinia, Express ve Firebase ile yeniden kurmak. Hedef sitenin düzeni örnek alındı; logo, fotoğraf ve metinler telif nedeniyle kullanılmadı, yerlerine kurgusal PRISMA markası ve özgün çizimler kondu.

## 2. Mimari

**Bileşenler** Atomic Design katmanlarına ayrıldı: 19 atom, 29 molekül, 32 organizma, 4 layout, 35 sayfa. Moleküller yalnızca prop/emit ile çalışır; store'a ilk erişen katman organizmadır. Bu kural bir testle denetlenir.

**Veri** ikiye ayrıldı. Herkese aynı olan katalog Express API'sinden (17 uç, yerel JSON), kullanıcıya özel veri Firebase'den gelir. Uygulama Firebase'i doğrudan değil `UserBackend` arayüzü üzerinden çağırır; böylece `.env` doldurulmadan da demo modunda çalışır.

**Render yöntemi** sayfanın içeriğine göre seçildi: fiyat ve stok gösteren sayfalar SSR (9), değişmeyen metinler SSG (11), kişiye özel sayfalar CSR (15).

## 3. Öne çıkan kararlar

- **Sepette fiyat saklanmaz.** Yalnızca ürün, seçenek ve adet tutulur; fiyat her açılışta API'den gelir. Böylece eski fiyat gösterilmez.
- **Filtreler adres çubuğundadır.** Bağlantı paylaşılabilir, geri tuşu çalışır, SSR filtrelenmiş sonucu üretir.
- **Misafir sepeti** girişte hesaptaki sepetle birleştirilir.
- **Ödeme adımları** middleware ile korunur; adres seçilmeden kargo, kargo seçilmeden ödeme açılmaz.
- **Firestore kuralları** her belgeyi sahibine kapatır. Yorumlar herkese açık okunur, siparişler sonradan değiştirilemez.

## 4. Test

- Vitest: API, sepet hesabı, biçimlendirme, doğrulama ve mimari kurallar (66 test).
- Firebase emülatöründe güvenlik kuralları (6 test).
- Chrome'da arama, sepet, kayıt, ödeme, sipariş, favori, yorum ve çıkış akışı; hem demo modunda hem emülatörde.
- Üç ekran genişliğinde konsol ve taşma taraması; temiz klonda kurulum, `build` ve `generate`.

## 5. Karşılaşılan sorunlar

- **Emülatörde yazma takılması:** Tarayıcı geri tuşu için eski sayfaları saklarken Firestore bağlantılarını açık tutuyordu ve altı bağlantı sınırı doluyordu. Sayfadan çıkarken bağlantı bırakılarak çözüldü.
- **Hidrasyon:** Tarihler sabit saat diliminde biçimlendirildi, kullanıcı verisi hidrasyondan sonra yüklendi.

## 6. Sınırlar

Ödeme simülasyondur. Sipariş tutarını sunucu doğrulamaz, stok düşmez; gerçek bir mağazada sipariş sunucuda oluşturulmalıdır.

## 7. Yapay zekâ kullanımı ve kişisel değerlendirme

Kod Claude Code ile yazıldı; ayrıntılar `AI-LOG.md` dosyasındadır.

_Öğrencinin kendi değerlendirmesi: ne öğrendim, neyi değiştirdim, neyi farklı yapardım._
