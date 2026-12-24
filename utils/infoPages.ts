/** Bilgilendirme sayfalarının metinleri. Hedef siteden kopyalanmamış, bu proje için yazılmış örneklerdir. */
import type { Banner, InfoSection } from '~/types'

const section = (heading: string, ...paragraphs: string[]): InfoSection => ({ heading, paragraphs })

export const ABOUT: InfoSection[] = [
  section('Hikâyemiz', 'PRISMA, Web Programlama dersi dönem projesi için kurgulanmış bir sporcu içeceği markasıdır.', 'Mağazadaki ürünler, markalar ve fiyatlar örnek veridir; gerçek bir satış yapılmaz.'),
  section('Projenin amacı', 'Gerçek bir e-ticaret sitesinin arayüzünü ve akışlarını Nuxt, Pinia, Express ve Firebase ile yeniden kurmak.'),
  section('Görseller', 'Logo, ürün ve kampanya görsellerinin tamamı proje içindeki betikle çizilmiştir.'),
]
export const PRIVACY: InfoSection[] = [
  section('Sakladığımız veriler', 'Hesap açarsanız adınız, telefonunuz, e-postanız, adresleriniz, sepetiniz, favorileriniz, siparişleriniz ve yorumlarınız saklanır.', 'Misafir sepeti ve çerez bildirimi tercihiniz yalnızca tarayıcınızda tutulur.'),
  section('Ödeme bilgileri', 'Ödeme simüle edilir. Kart numarası ve CVV kaydedilmez; siparişte yalnızca kartın son dört hanesi görünür.'),
  section('Herkese açık veriler', 'Yazdığınız yorumlar, adınız ve soyadınızın baş harfiyle birlikte ürün sayfasında herkese görünür.'),
  section('Verilerinizi silme', 'Adreslerinizi ve yorumlarınızı hesap sayfanızdan silebilirsiniz.'),
]
export const RETURNS: InfoSection[] = [
  section('İptal', 'Kargoya verilmeyen siparişler iptal edilebilir.'),
  section('İade süresi', 'Ürünü teslim aldığınız günden itibaren 15 gün içinde iade talebi oluşturabilirsiniz.'),
  section('İade edilemeyen ürünler', 'Ambalajı açılmış gıda ürünleri sağlık ve hijyen nedeniyle iade edilemez.'),
  section('Değişim', 'Matara, havlu ve şapka gibi ürünlerde kullanılmamış olmak şartıyla renk veya beden değişimi yapılabilir.'),
]
export const TERMS: InfoSection[] = [
  section('Kapsam', 'Bu koşullar örnek metindir ve yalnızca eğitim amaçlı bu site için yazılmıştır.'),
  section('Hesap güvenliği', 'Şifrenizi kimseyle paylaşmayın. Bu sitede başka yerlerde kullandığınız bir şifreyi kullanmayın.'),
  section('Yorum kuralları', 'Hakaret, reklam ve kişisel bilgi içeren yorumlar yayından kaldırılabilir.'),
]
export const SALES: InfoSection[] = [
  section('Taraflar ve konu', 'Bu sayfa, bir mesafeli satış sözleşmesinin e-ticaret sitesinde nasıl sunulduğunu gösteren örnektir; hukuki geçerliliği yoktur.'),
  section('Teslimat', 'Ürünlerin seçilen kargo seçeneğine göre teslim edildiği varsayılır.'),
  section('Cayma hakkı', 'Cayma hakkına ilişkin örnek koşullar İptal ve İade Koşulları sayfasındadır.'),
]
export const KVKK: InfoSection[] = [
  section('Aydınlatma', 'Bu metin örnektir. Gerçek bir işletme, veri sorumlusunun kimliğini, işleme amaçlarını ve hukuki sebepleri burada açıklar.'),
  section('Bu projede işlenen veriler', 'Hesap, adres ve sipariş kayıtları yalnızca sitenin işlevlerini göstermek için kullanılır ve üçüncü kişilerle paylaşılmaz.'),
  section('Haklarınız', 'Verilerinize erişme, düzeltme ve silme taleplerinizi hesap sayfanız üzerinden gerçekleştirebilirsiniz.'),
]
export const MARKETING: InfoSection[] = [
  section('Onay', 'Bülten formunu doldurmanız kampanya e-postası almayı kabul ettiğiniz anlamına gelir. Bu projede e-posta gönderilmez.'),
  section('Onayı geri çekme', 'Gerçek bir sistemde her iletinin altında abonelikten çıkma bağlantısı bulunur.'),
]

export const FAQ = [
  { question: 'Kargo ücreti ne kadar?', answer: 'Standart kargo tüm siparişlerde ücretsizdir. Hızlı ve randevulu teslimat ücretlidir.' },
  { question: 'Siparişim ne zaman gelir?', answer: 'Standart kargo 2-4 iş günü, hızlı kargo ertesi iş günü teslim edilir.' },
  { question: 'Ürünü iade edebilir miyim?', answer: 'Açılmamış ürünleri 15 gün içinde iade edebilirsiniz.' },
  { question: 'Üye olmadan alışveriş yapabilir miyim?', answer: 'Sepete ürün ekleyebilirsiniz; ödeme adımında giriş yapmanız istenir ve sepetiniz hesabınıza taşınır.' },
  { question: 'Gerçekten ödeme alınıyor mu?', answer: 'Hayır. Bu bir ders projesidir, ödeme adımı simülasyondur.' },
]

export const MEMBERSHIP: InfoSection[] = [
  section('Taraflar', 'Bu metin, üyelik sözleşmesinin sitede nasıl sunulduğunu gösteren örnektir; hukuki geçerliliği yoktur.'),
  section('Üyeliğin başlaması', 'Kayıt formunu doldurup bu metni onayladığınızda hesabınız açılır.', 'Kayıtta verdiğiniz bilgilerin doğru olması sizin sorumluluğunuzdadır.'),
  section('Hesabın kullanımı', 'Hesabınız kişiseldir. Şifrenizin gizliliğini korumak size aittir.'),
  section('Üyeliğin sona ermesi', 'Hesabınızı kullanmayı dilediğiniz zaman bırakabilirsiniz.'),
]
export const ORDER_HELP: InfoSection[] = [
  section('Paketinizi teslim alırken', 'Kargo görevlisi yanınızdayken kutuyu kontrol edin. Ezilme, açılma veya eksik varsa teslim almadan önce tutanak tutturun.'),
  section('Yardıma mı ihtiyacınız var?', 'Sipariş numaranızla birlikte iletişim formundan bize yazabilirsiniz.'),
]

const athlete = (id: string, name: string, sport: string, flavour: string): Banner => ({
  id,
  placement: 'gallery',
  image: `/images/scenes/${id}.svg`,
  mobileImage: null,
  alt: `${name}, ${sport}`,
  href: `/urun/prisma-hydration-${flavour}-500-ml`,
  buttonLabel: 'Daha Fazla',
})
/** Kurgusal kadro. Bağlantı, sporcunun favori ürününe gider. */
export const ATHLETES: Banner[] = [
  athlete('takim-1', 'Deniz K.', 'uzun mesafe koşusu', 'mavi-serinlik'),
  athlete('takim-2', 'Ekin A.', 'basketbol', 'cilek-karpuz'),
  athlete('takim-3', 'Rüzgâr T.', 'rüzgâr sörfü', 'tropik-firtina'),
  athlete('takim-4', 'Umut S.', 'tırmanış', 'gece-yarisi'),
]
