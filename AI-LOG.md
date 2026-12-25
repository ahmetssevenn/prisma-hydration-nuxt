# AI-LOG

**Araç:** Claude Code (model: Claude Opus 5.6). Kodun, testlerin ve belgelerin tamamını araç yazdı; commit'lerdeki `Co-Authored-By` satırı bunu gösterir.

**Verilen istemler (özet):** Teknik şartlar istem metnine tek tek yazılmadı, ekte verilen gereksinim belgesiyle aktarıldı.

- **İ1:** Projenin, daha önce yaptırılan Vue kopyası incelenerek ve gereksinim belgesine uyularak yapılması istendi. Belgedeki başlıca şartlar: Nuxt 3, TypeScript strict, Pinia, Express, Firebase Auth + Firestore, Atomic Design, sayfa bazında SSR/SSG/CSR.
- **İ2:** Hedef site olarak benim seçtiğim drinkprimeturkey.com verildi; belgedeki kurallara uyularak sitenin aynısının yapılması istendi.

**Geliştirilmiş istem (proje bittikten sonra yazıldı, bu projede kullanılmadı):** Aynı işe yeniden başlansa verilecek istem:

> drinkprimeturkey.com arayüzünü Nuxt 3 ve TypeScript strict ile yeniden kur; `any` kullanma. Bileşenleri Atomic Design'a göre ayır; atom ve moleküller store'a erişmesin. Katalog verisi Express'ten, kullanıcı verisi Firebase Auth + Firestore'dan gelsin. Katalog sayfaları SSR, bilgi sayfaları SSG, sepet, ödeme ve hesap CSR olsun. Firestore kuralları her belgeyi yalnızca sahibine açsın. Logo, fotoğraf ve metin kopyalama. Önce plan yaz, onaydan sonra kodla; her adımı tip denetimi ve testle doğrula.

Aşağıdaki kayıtlar İ1 ve İ2 altında yapılan işleri anlatır. "Kontrol" satırı aracın yaptığı denetimdir. "Benim değerlendirmem" satırları öğrencinin görüşüdür; metinleri araçla birlikte yazıldı.

## 1. Yığın ve proje iskeleti (İ1)
- **Çıktı:** Eski Vue + JavaScript kopyası yerine ayrı bir Nuxt 3 + TypeScript projesi. Render kuralları `routeRules` içinde.
- **Kontrol:** `titleTemplate` fonksiyonu yapılandırmada tip hatası verdi; önce metne çevrildi, sonra `app.vue` içine taşındı.
- **Benim değerlendirmem / elle düzeltmem:** Render kurallarının tek dosyada olması anlaşılır; hangi sayfanın SSR, SSG ya da CSR olduğu tek yerden görülüyor. Elle düzeltme yapmadım.

## 2. Özgün görsel ve veri üretimi (İ1)
- **Çıktı:** 114 ürünü ve SVG görsellerini üreten betikler. Telif kuralı nedeniyle hedef sitenin görselleri kullanılmadı.
- **Kontrol:** Şişe etiketinde aroma adı marka yazısıyla çakışıyordu, mozaik görsellerde yazı mobilde kırpılıyordu; çizim betiği düzeltildi.
- **Benim değerlendirmem / elle düzeltmem:** Çizimler gerçek fotoğraf kadar iyi değil, ama telif kuralına uyuyor ve 100 ürün şartını karşılıyor. Elle düzeltme yapmadım.

## 3. Express API (İ1)
- **Çıktı:** 17 uç; filtre, sıralama, sayfalama ve Türkçe karakterden bağımsız arama.
- **Kontrol:** İlk testlerde iki hata çıktı. İkisi de testteki yanlış alan adlarındandı (`price`, `pageCount`); API değil test düzeltildi.
- **Benim değerlendirmem / elle düzeltmem:** Filtre, sıralama ve sayfalama sunucuda yapıldığı için sayfaya yalnızca gereken ürünler geliyor. Hatanın API'de değil testte olması, testlerin de kontrol edilmesi gerektiğini gösterdi. Elle düzeltme yapmadım.

## 4. Firebase ve demo modu (İ1)
- **Çıktı:** `UserBackend` arayüzü ve iki uygulaması. `.env` boşken de site denenebiliyor.
- **Kontrol:** Akış demo modunda geçti ama emülatörde adres kaydı takıldı. Neden, tarayıcının sakladığı eski sayfaların emülatör bağlantılarını tutmasıydı; sayfadan çıkarken bağlantı bırakılıyor.
- **Benim değerlendirmem / elle düzeltmem:** Demo modu, Firebase bilgisi olmayan birinin de siteyi açabilmesi için yararlı. Kodda elle düzeltme yapmadım; Firebase projesinin dört yapılandırma değerini `.env` dosyasına kendim girdim ve araçla paylaşmadım.

## 5. Güvenlik kuralları (İ1)
- **Çıktı:** Altı koleksiyon için sahiplik kuralları; sipariş sonradan değiştirilemez.
- **Kontrol:** Emülatörde altı test: başka kullanıcı ve misafir okuyamıyor, yazamıyor. Emülatör aracının son sürümü Java 25 istediği için 14 sürümüne sabitlendi.
- **Benim değerlendirmem / elle düzeltmem:** En önemli bölümlerden biri, çünkü tarayıcıdaki kontroller aşılabilir; asıl korumayı bu kurallar sağlıyor. Yorumlar bilerek herkese açık. Elle düzeltme yapmadım.

## 6. Atomic Design katmanları (İ1)
- **Çıktı:** 19 atom, 29 molekül, 32 organizma.
- **Kontrol:** Organizmalar bir ara yanlışlıkla `molecules` klasörüne yazıldı, commit'ten önce taşındı. Katman kuralı artık testle denetleniyor.
- **Benim değerlendirmem / elle düzeltmem:** Katmanlar bir bileşenin nereye yazılacağını netleştiriyor. Araç buna rağmen klasörü karıştırdı; kuralın testle denetlenmesi bu yüzden iyi oldu. Elle düzeltme yapmadım.

## 7. Sepet ve ödeme akışı (İ1)
- **Çıktı:** Misafir sepeti, girişte birleştirme, kupon, üç adımlı ödeme.
- **Kontrol:** Chrome'da uçtan uca denendi: adım atlanamıyor, sipariş sonrası sepet boşalıyor.
- **Bilinen sınır:** Tutar tarayıcıda hesaplanıyor (README > Bilinen eksikler).
- **Benim değerlendirmem / elle düzeltmem:** Sepette fiyatın saklanmaması doğru, çünkü fiyat değişirse eski fiyat görünmüyor. Eksik yanı, sipariş tutarının sunucuda doğrulanmaması. Elle düzeltme yapmadım.

## 8. Form doğrulama (İ1)
- **Çıktı:** `useFormValidation` ve doğrulayıcılar; giriş, kayıt, adres ve ödeme formları.
- **Kontrol:** Kayıt formundaki `values` kendi tanımı içinde kullanıldığı için TypeScript örtük `any` hatası verdi; dönüş tipi yazıldı.
- **Benim değerlendirmem / elle düzeltmem:** Aynı doğrulama kodunun dört formda kullanılması tekrarı önlüyor. Bu doğrulama kullanıcıya yardım içindir, güvenlik için tek başına yetmez. Elle düzeltme yapmadım.

## 9. Hedef siteyle karşılaştırma (İ2)
- **Çıktı:** Hedef site tarayıcıda açılıp sayfa sayfa karşılaştırıldı. Menü, üst simgeler, sekmeli giriş/kayıt, alt çizgili form alanları, iletişim, SSS, sipariş sorgulama, takım ve sözleşme sayfaları eşleştirildi; eksik olan Üyelik Sözleşmesi eklendi.
- **Kontrol:** Değişiklikten sonra akış testi yeniden çalıştırıldı.
- **Benim değerlendirmem / elle düzeltmem:** Sitenin hedefe daha çok benzemesini istedim; karşılaştırmadan sonra menü, giriş ve form düzeni yaklaştı. Logo ve görseller telif nedeniyle farklı kaldı. Elle düzeltme yapmadım.

## 10. Duyarlılık, konsol ve erişilebilirlik (İ1)
- **Çıktı:** 26 adres 1366, 820 ve 375 piksel genişlikte tarandı.
- **Kontrol:** Konsol hatası ve yatay taşma çıkmadı. Boş arama sayfasında `h1` eksikti, eklendi.
- **Benim değerlendirmem / elle düzeltmem:** Üç ekran genişliğinin denenmesi yeterli bir temel kontrol. Lighthouse ölçümü yapılmadı, bu bir eksik. Elle düzeltme yapmadım.

## 11. Temiz kurulum ve derleme (İ1)
- **Çıktı:** Depo ayrı bir klasöre klonlanıp kuruldu; `build` ve `generate` çalıştırıldı.
- **Kontrol:** İkisi de hatasız. API kapalıyken `generate` yine çalışıyor, SSR sayfaları "Tekrar dene" ekranı gösteriyor.
- **Benim değerlendirmem / elle düzeltmem:** Temiz kurulum çalıştı. Ancak siteyi birkaç terminalde birden açınca ürünler yüklenmedi; bunu kullanırken ben fark edip bildirdim, port denetimini araç ekledi. Elle düzeltme yapmadım.
