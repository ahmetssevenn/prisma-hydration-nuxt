# AI-LOG

**Araç:** Claude Code (model: Claude Opus 5.6). Kodun, testlerin ve belgelerin tamamını araç yazdı; commit'lerdeki `Co-Authored-By` satırı bunu gösterir.

**Verilen istemler (olduğu gibi):**

- **İ1:** "web programlama dersi için hoca bizden bir internet sitesinin kopyasını yapmamızı istedi ve gereksinim pdfsi yolladı ben daha önce sitenin bir kopyasını claudea yaptırdım senden istediğim bu siteye bakıp gereksinimlere uyarak siteyi yapman"
- **İ2:** "https://drinkprimeturkey.com senden istediğim talimatlara uyarak bu sitenin aynısını yapman"

Aşağıdaki kayıtlar bu iki istem altında yapılan işleri anlatır. "Kontrol" satırı aracın yaptığı denetimdir. **"Benim değerlendirmem" satırlarını öğrenci doldurur; doldurulmadan teslim edilmemelidir.**

## 1. Yığın ve proje iskeleti (İ1)
- **Çıktı:** Eski Vue + JavaScript kopyası yerine ayrı bir Nuxt 3 + TypeScript projesi. Render kuralları `routeRules` içinde.
- **Kontrol:** `titleTemplate` fonksiyonu yapılandırmada tip hatası verdi; önce metne çevrildi, sonra `app.vue` içine taşındı.
- **Benim değerlendirmem / elle düzeltmem:** _doldurulacak_

## 2. Özgün görsel ve veri üretimi (İ1)
- **Çıktı:** 114 ürünü ve SVG görsellerini üreten betikler. Telif kuralı nedeniyle hedef sitenin görselleri kullanılmadı.
- **Kontrol:** Şişe etiketinde aroma adı marka yazısıyla çakışıyordu, mozaik görsellerde yazı mobilde kırpılıyordu; çizim betiği düzeltildi.
- **Benim değerlendirmem / elle düzeltmem:** _doldurulacak_

## 3. Express API (İ1)
- **Çıktı:** 17 uç; filtre, sıralama, sayfalama ve Türkçe karakterden bağımsız arama.
- **Kontrol:** İlk testlerde iki hata çıktı. İkisi de testteki yanlış alan adlarındandı (`price`, `pageCount`); API değil test düzeltildi.
- **Benim değerlendirmem / elle düzeltmem:** _doldurulacak_

## 4. Firebase ve demo modu (İ1)
- **Çıktı:** `UserBackend` arayüzü ve iki uygulaması. `.env` boşken de site denenebiliyor.
- **Kontrol:** Akış demo modunda geçti ama emülatörde adres kaydı takıldı. Neden, tarayıcının sakladığı eski sayfaların emülatör bağlantılarını tutmasıydı; sayfadan çıkarken bağlantı bırakılıyor.
- **Benim değerlendirmem / elle düzeltmem:** _doldurulacak_

## 5. Güvenlik kuralları (İ1)
- **Çıktı:** Altı koleksiyon için sahiplik kuralları; sipariş sonradan değiştirilemez.
- **Kontrol:** Emülatörde altı test: başka kullanıcı ve misafir okuyamıyor, yazamıyor. Emülatör aracının son sürümü Java 25 istediği için 14 sürümüne sabitlendi.
- **Benim değerlendirmem / elle düzeltmem:** _doldurulacak_

## 6. Atomic Design katmanları (İ1)
- **Çıktı:** 19 atom, 29 molekül, 32 organizma.
- **Kontrol:** Organizmalar bir ara yanlışlıkla `molecules` klasörüne yazıldı, commit'ten önce taşındı. Katman kuralı artık testle denetleniyor.
- **Benim değerlendirmem / elle düzeltmem:** _doldurulacak_

## 7. Sepet ve ödeme akışı (İ1)
- **Çıktı:** Misafir sepeti, girişte birleştirme, kupon, üç adımlı ödeme.
- **Kontrol:** Chrome'da uçtan uca denendi: adım atlanamıyor, sipariş sonrası sepet boşalıyor.
- **Bilinen sınır:** Tutar tarayıcıda hesaplanıyor (README > Bilinen eksikler).
- **Benim değerlendirmem / elle düzeltmem:** _doldurulacak_

## 8. Form doğrulama (İ1)
- **Çıktı:** `useFormValidation` ve doğrulayıcılar; giriş, kayıt, adres ve ödeme formları.
- **Kontrol:** Kayıt formundaki `values` kendi tanımı içinde kullanıldığı için TypeScript örtük `any` hatası verdi; dönüş tipi yazıldı.
- **Benim değerlendirmem / elle düzeltmem:** _doldurulacak_

## 9. Hedef siteyle karşılaştırma (İ2)
- **Çıktı:** Hedef site tarayıcıda açılıp sayfa sayfa karşılaştırıldı. Menü, üst simgeler, sekmeli giriş/kayıt, alt çizgili form alanları, iletişim, SSS, sipariş sorgulama, takım ve sözleşme sayfaları eşleştirildi; eksik olan Üyelik Sözleşmesi eklendi.
- **Kontrol:** Değişiklikten sonra akış testi yeniden çalıştırıldı.
- **Benim değerlendirmem / elle düzeltmem:** _doldurulacak_

## 10. Duyarlılık, konsol ve erişilebilirlik (İ1)
- **Çıktı:** 26 adres 1366, 820 ve 375 piksel genişlikte tarandı.
- **Kontrol:** Konsol hatası ve yatay taşma çıkmadı. Boş arama sayfasında `h1` eksikti, eklendi.
- **Benim değerlendirmem / elle düzeltmem:** _doldurulacak_

## 11. Temiz kurulum ve derleme (İ1)
- **Çıktı:** Depo ayrı bir klasöre klonlanıp kuruldu; `build` ve `generate` çalıştırıldı.
- **Kontrol:** İkisi de hatasız. API kapalıyken `generate` yine çalışıyor, SSR sayfaları "Tekrar dene" ekranı gösteriyor.
- **Benim değerlendirmem / elle düzeltmem:** _doldurulacak_
