/** Her sayfada ortak olan menü, footer ve duyuru içerikleri */
import type { Announcement, LinkGroup, NavigationLink, OrderStatus } from '~/types'
import type { IconName } from './icons'

export const ANNOUNCEMENTS: Announcement[] = [
  { text: 'STANDART KARGO TÜM ÜRÜNLERDE ÜCRETSİZ', href: '/tum-urunler' },
  { text: 'SEPETTE %10 İNDİRİM İÇİN KOD: PRISMA10', href: '/tum-urunler' },
]

const link = (label: string, href: string): NavigationLink => ({ label, href })

export const NAV_LINKS: NavigationLink[] = [
  link('Anasayfa', '/'),
  {
    ...link('Ürünler', '/tum-urunler'),
    children: [
      link('Hidrasyon İçecekleri', '/kategori/hidrasyon-icecekleri'),
      link('Enerji İçecekleri', '/kategori/enerji-icecekleri'),
      link('Toz İçecekler', '/kategori/toz-icecekler'),
      link('Elektrolit Tabletleri', '/kategori/elektrolit-tabletleri'),
      link('Protein İçecekleri', '/kategori/protein-icecekleri'),
      link('Protein Barlar', '/kategori/protein-barlar'),
      link('Vitaminli Sular', '/kategori/vitaminli-sular'),
      link('Avantajlı Paketler', '/kategori/avantajli-paketler'),
      link('Mataralar', '/kategori/mataralar'),
      link('Spor Aksesuarları', '/kategori/spor-aksesuarlari'),
      link('Markalar', '/markalar'),
      link('Kampanyalar', '/kampanyalar'),
    ],
  },
  link('Bize Ulaşın', '/iletisim'),
  { ...link('Hakkımızda', '/hakkimizda'), children: [link('Team+ Sporcular', '/takim-sporcular'), link('Biz Kimiz', '/hakkimizda')] },
]

export const FOOTER_GROUPS: LinkGroup[] = [
  { title: 'Kategoriler', links: [link('Anasayfa', '/'), link('Ürünler', '/tum-urunler'), link('Markalar', '/markalar'), link('Kampanyalar', '/kampanyalar')] },
  { title: 'Hesabım', links: [link('Giriş Yap', '/giris'), link('Kayıt Ol', '/kayit'), link('Siparişim Nerede', '/siparis-takip')] },
  { title: 'Hakkımızda', links: [link('Biz Kimiz', '/hakkimizda'), link('Bize Ulaşın', '/iletisim'), link('S.S.S', '/sss')] },
  {
    title: 'Sözleşmeler',
    links: [
      link('Mesafeli Satış Sözleşmesi', '/mesafeli-satis-sozlesmesi'),
      link('İptal & İade Koşulları', '/iade-kosullari'),
      link('Gizlilik Politikası', '/gizlilik-politikasi'),
      link('Ticari Elektronik İleti Onayı', '/ticari-elektronik-ileti-onayi'),
      link('Kullanım Koşulları', '/kullanim-kosullari'),
      link('KVKK Aydınlatma Metni', '/kvkk-aydinlatma-metni'),
    ],
  },
]

export const SOCIAL_LINKS: { icon: IconName; href: string; label: string }[] = [{ icon: 'instagram', href: 'https://www.instagram.com', label: 'Instagram' }]

export const FEATURES = [
  { icon: '/images/icons/guvenli.svg', text: '256 Bit SSL ile güvende alışveriş' },
  { icon: '/images/icons/kargo.svg', text: 'Tüm Ürünlerde Ücretsiz Kargo' },
  { icon: '/images/icons/iade.svg', text: '15 gün içerisinde iade' },
]

export const PRODUCT_FEATURES = [
  { icon: '/images/icons/kargo.svg', text: 'Ücretsiz Kargo' },
  { icon: '/images/icons/iade.svg', text: '15 gün içinde iade' },
]

export const CHECKOUT_STEPS = [link('Adres', '/odeme/adres'), link('Kargo', '/odeme/kargo'), link('Ödeme', '/odeme/kart')]

export const ACCOUNT_LINKS: { label: string; href: string; icon: IconName }[] = [
  { label: 'Profilim', href: '/hesabim', icon: 'user' },
  { label: 'Siparişlerim', href: '/hesabim/siparisler', icon: 'bag' },
  { label: 'Adreslerim', href: '/hesabim/adresler', icon: 'edit' },
  { label: 'Favorilerim', href: '/hesabim/favoriler', icon: 'heart' },
  { label: 'Yorumlarım', href: '/hesabim/yorumlar', icon: 'message' },
]

export const ORDER_STATUS: Record<OrderStatus, { label: string; tone: 'neutral' | 'warning' | 'success' }> = {
  preparing: { label: 'Hazırlanıyor', tone: 'warning' },
  shipped: { label: 'Kargoda', tone: 'neutral' },
  delivered: { label: 'Teslim edildi', tone: 'success' },
}
