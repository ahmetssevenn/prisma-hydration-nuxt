/**
 * Örnek kataloğu üretir: server-api/data/*.json ve public/images/**.
 * Çıktı deterministiktir; aynı tanımlar her çalıştırmada aynı dosyaları verir.
 * Çalıştırma: npm run data
 */
import { mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { Banner, Brand, Campaign, CatalogReview, Category, Coupon, Product, ProductVariant, ShippingMethod } from '../types'
import { slugify } from '../utils/format'
import { favicon, featureIcons, logo, productImages, scene } from './artwork'
import type { PackArt, PackShape } from './artwork'

const ROOT = join(import.meta.dirname, '..')
const DATA = join(ROOT, 'server-api', 'data')
const IMAGES = join(ROOT, 'public', 'images')

/** Tohumlu sözde rastgele sayı üreteci (mulberry32) */
function createRandom(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
const random = createRandom(2026)
const between = (min: number, max: number) => Math.floor(random() * (max - min + 1)) + min

// ---------------------------------------------------------------- Markalar
const BRANDS = [
  { name: 'PRISMA', color: '#111111', description: 'Düşük kalorili hidrasyon içecekleri ve elektrolit ürünleri.' },
  { name: 'VOLTERA', color: '#e11d48', description: 'Yoğun tempolu günler için kafeinli içecekler.' },
  { name: 'AKUVA', color: '#0284c7', description: 'Vitamin ve mineral eklenmiş aromalı sular.' },
  { name: 'KINETRA', color: '#7c3aed', description: 'Antrenman sonrası protein ve amino asit ürünleri.' },
  { name: 'SOLVIA', color: '#ea580c', description: 'Suya atılan elektrolit ve vitamin tabletleri.' },
  { name: 'ZIRVEFIT', color: '#15803d', description: 'Doğa sporları için bar ve toz içecekler.' },
  { name: 'MEYVANA', color: '#db2777', description: 'Meyve ağırlıklı, ilave şekersiz tarifler.' },
  { name: 'DEPOMATA', color: '#334155', description: 'Matara, shaker ve spor aksesuarları.' },
]

// ---------------------------------------------------------------- Tatlar ve renkler
const FLAVOURS: Record<string, [from: string, to: string, accent: string]> = {
  'Çilek Karpuz': ['#ff5a7a', '#d3134a', '#7ed957'],
  'Buzlu Lolipop': ['#4aa8ff', '#d92b4b', '#ffffff'],
  'Mavi Serinlik': ['#5fd0ff', '#0b61c4', '#c7f3ff'],
  'Kar Topu': ['#a9c9ff', '#5c79d6', '#ffffff'],
  'Mavi Ahududu': ['#2f7bff', '#0a2fa8', '#59e0ff'],
  'Tropik Fırtına': ['#ffb238', '#f0561d', '#ffe75e'],
  'Gece Yarısı': ['#4b2a8c', '#160b38', '#b06bff'],
  'Limon Misket': ['#c9ea3c', '#4f9a1c', '#fff36b'],
  'Üzüm Buzu': ['#9a5cff', '#4c1d95', '#e2c4ff'],
  'Portakal Mango': ['#ff9f1c', '#e85d04', '#ffd166'],
  'Yeşil Elma': ['#7ddf64', '#2b8a3e', '#d8f5a2'],
  'Vişne Kola': ['#b3123b', '#4a0616', '#ff7a90'],
  'Şeftali': ['#ffb39a', '#f0745a', '#ffe0c7'],
  'Nane Limon': ['#5eead4', '#0f766e', '#ecfccb'],
  'Çikolata': ['#9b6a4a', '#4a2a18', '#d9a679'],
  'Vanilya': ['#e8cf9a', '#b58a3c', '#fff3d6'],
  'Fıstık Ezmesi': ['#d99a4e', '#8a531c', '#ffd9a0'],
  'Yaban Mersini': ['#6a7bff', '#2a2f8f', '#c3caff'],
  'Hindistan Cevizi': ['#cfd8dc', '#78909c', '#ffffff'],
  'Kahve': ['#a1785c', '#3e2723', '#e0c3a6'],
}

const COLORS: Record<string, [string, string, string]> = {
  Siyah: ['#4a4a4a', '#111111', '#8a8a8a'],
  Beyaz: ['#d8dde3', '#9aa3ad', '#ffffff'],
  Lacivert: ['#2f4f8f', '#0f1f45', '#6d8fd6'],
  Kırmızı: ['#ef4444', '#991b1b', '#fca5a5'],
  Yeşil: ['#34a06b', '#14532d', '#a7f3d0'],
  Mor: ['#8b5cf6', '#4c1d95', '#ddd6fe'],
}

// ---------------------------------------------------------------- Kategoriler ve ürün kalıpları
type VariantKind = 'pack' | 'weight' | 'size' | 'single'

interface ProductLine {
  brand: string
  title: string
  suffix: string
  shape: PackShape
  basePrice: number
  variants: VariantKind
  /** Tat veya renk adları; her biri ayrı bir üründür */
  options: string[]
}

interface CategoryDefinition {
  name: string
  description: string
  lines: ProductLine[]
}

const CATEGORIES: CategoryDefinition[] = [
  {
    name: 'Hidrasyon İçecekleri',
    description: 'Elektrolit, vitamin ve hindistan cevizi suyu içeren, kafeinsiz sporcu içecekleri.',
    lines: [
      {
        brand: 'PRISMA',
        title: 'Prisma Hydration',
        suffix: '500 ml',
        shape: 'bottle',
        basePrice: 249,
        variants: 'pack',
        options: ['Çilek Karpuz', 'Buzlu Lolipop', 'Mavi Serinlik', 'Kar Topu', 'Mavi Ahududu', 'Tropik Fırtına', 'Gece Yarısı', 'Limon Misket', 'Üzüm Buzu', 'Portakal Mango'],
      },
      { brand: 'MEYVANA', title: 'Meyvana Izotonik', suffix: '500 ml', shape: 'bottle', basePrice: 129, variants: 'pack', options: ['Yeşil Elma', 'Şeftali', 'Çilek Karpuz'] },
    ],
  },
  {
    name: 'Enerji İçecekleri',
    description: 'Kafeinli gazlı içecekler. 18 yaş altı, hamile ve emziren kişiler için uygun değildir.',
    lines: [
      { brand: 'PRISMA', title: 'Prisma Energy', suffix: '330 ml', shape: 'can', basePrice: 119, variants: 'pack', options: ['Mavi Ahududu', 'Çilek Karpuz', 'Limon Misket', 'Tropik Fırtına', 'Buzlu Lolipop'] },
      { brand: 'VOLTERA', title: 'Voltera Max', suffix: '250 ml', shape: 'can', basePrice: 69, variants: 'pack', options: ['Vişne Kola', 'Gece Yarısı', 'Yeşil Elma', 'Portakal Mango', 'Üzüm Buzu', 'Nane Limon', 'Kar Topu'] },
    ],
  },
  {
    name: 'Toz İçecekler',
    description: 'Suyla karıştırılan hidrasyon ve performans tozları.',
    lines: [
      { brand: 'PRISMA', title: 'Prisma Hydration Stick', suffix: '16 Adet', shape: 'box', basePrice: 549, variants: 'single', options: ['Çilek Karpuz', 'Mavi Ahududu', 'Limon Misket', 'Üzüm Buzu', 'Tropik Fırtına'] },
      { brand: 'ZIRVEFIT', title: 'Zirvefit Isotonic Toz', suffix: '', shape: 'tub', basePrice: 689, variants: 'weight', options: ['Portakal Mango', 'Yeşil Elma', 'Mavi Serinlik', 'Vişne Kola', 'Nane Limon', 'Şeftali'] },
    ],
  },
  {
    name: 'Elektrolit Tabletleri',
    description: 'Bir bardak suda çözünen elektrolit ve vitamin tabletleri.',
    lines: [
      { brand: 'SOLVIA', title: 'Solvia Elektrolit', suffix: '20 Tablet', shape: 'tube', basePrice: 159, variants: 'pack', options: ['Limon Misket', 'Portakal Mango', 'Yaban Mersini', 'Çilek Karpuz', 'Nane Limon', 'Üzüm Buzu'] },
      { brand: 'SOLVIA', title: 'Solvia Vitamin C', suffix: '15 Tablet', shape: 'tube', basePrice: 139, variants: 'pack', options: ['Şeftali', 'Yeşil Elma', 'Tropik Fırtına', 'Mavi Serinlik', 'Vişne Kola'] },
    ],
  },
  {
    name: 'Protein İçecekleri',
    description: 'İçime hazır, yüksek proteinli sütlü içecekler.',
    lines: [
      { brand: 'KINETRA', title: 'Kinetra Protein Shake', suffix: '330 ml', shape: 'carton', basePrice: 99, variants: 'pack', options: ['Çikolata', 'Vanilya', 'Kahve', 'Çilek Karpuz', 'Hindistan Cevizi', 'Fıstık Ezmesi'] },
      { brand: 'KINETRA', title: 'Kinetra Whey', suffix: '', shape: 'tub', basePrice: 1499, variants: 'weight', options: ['Çikolata', 'Vanilya', 'Kahve', 'Yaban Mersini', 'Fıstık Ezmesi'] },
    ],
  },
  {
    name: 'Protein Barlar',
    description: 'Antrenman çantasında taşınabilen lifli ve proteinli barlar.',
    lines: [
      { brand: 'ZIRVEFIT', title: 'Zirvefit Protein Bar', suffix: '50 g', shape: 'bar', basePrice: 64, variants: 'pack', options: ['Çikolata', 'Fıstık Ezmesi', 'Hindistan Cevizi', 'Yaban Mersini', 'Kahve', 'Vanilya'] },
      { brand: 'KINETRA', title: 'Kinetra Crisp Bar', suffix: '40 g', shape: 'bar', basePrice: 54, variants: 'pack', options: ['Çikolata', 'Çilek Karpuz', 'Vanilya', 'Şeftali', 'Portakal Mango'] },
    ],
  },
  {
    name: 'Vitaminli Sular',
    description: 'Şekersiz, hafif aromalı ve vitaminli sular.',
    lines: [
      { brand: 'AKUVA', title: 'Akuva Vitaminli Su', suffix: '500 ml', shape: 'water', basePrice: 45, variants: 'pack', options: ['Nane Limon', 'Yaban Mersini', 'Şeftali', 'Yeşil Elma', 'Üzüm Buzu', 'Portakal Mango', 'Çilek Karpuz'] },
      { brand: 'MEYVANA', title: 'Meyvana Meyveli Su', suffix: '400 ml', shape: 'water', basePrice: 39, variants: 'pack', options: ['Limon Misket', 'Mavi Ahududu', 'Tropik Fırtına', 'Vişne Kola'] },
    ],
  },
  {
    name: 'Avantajlı Paketler',
    description: 'Birden fazla tadı bir arada denemek isteyenler için karma kutular.',
    lines: [
      { brand: 'PRISMA', title: 'Prisma Hoş Geldin Paketi', suffix: '3 Adet', shape: 'box', basePrice: 739, variants: 'single', options: ['Buzlu Lolipop', 'Mavi Serinlik', 'Çilek Karpuz', 'Tropik Fırtına'] },
      { brand: 'PRISMA', title: 'Prisma Takım Paketi', suffix: '12 Adet', shape: 'box', basePrice: 2790, variants: 'single', options: ['Gece Yarısı', 'Mavi Ahududu', 'Limon Misket', 'Üzüm Buzu'] },
      { brand: 'AKUVA', title: 'Akuva Karma Koli', suffix: '24 Adet', shape: 'box', basePrice: 990, variants: 'single', options: ['Nane Limon', 'Şeftali', 'Yaban Mersini'] },
    ],
  },
  {
    name: 'Mataralar',
    description: 'Sızdırmaz kapaklı çelik termoslar ve BPA içermeyen shaker’lar.',
    lines: [
      { brand: 'DEPOMATA', title: 'Depomata Çelik Matara', suffix: '750 ml', shape: 'flask', basePrice: 799, variants: 'single', options: ['Siyah', 'Beyaz', 'Lacivert', 'Kırmızı', 'Yeşil', 'Mor'] },
      { brand: 'PRISMA', title: 'Prisma Spor Matara', suffix: '1 L', shape: 'flask', basePrice: 449, variants: 'single', options: ['Siyah', 'Kırmızı', 'Lacivert', 'Mor', 'Beyaz'] },
    ],
  },
  {
    name: 'Spor Aksesuarları',
    description: 'Havlu, çanta ve şapka gibi antrenman tamamlayıcıları.',
    lines: [
      { brand: 'DEPOMATA', title: 'Depomata Spor Havlusu', suffix: '', shape: 'towel', basePrice: 279, variants: 'size', options: ['Siyah', 'Lacivert', 'Yeşil', 'Mor'] },
      { brand: 'DEPOMATA', title: 'Depomata Antrenman Çantası', suffix: '', shape: 'bag', basePrice: 1190, variants: 'single', options: ['Siyah', 'Kırmızı', 'Lacivert', 'Yeşil'] },
      { brand: 'PRISMA', title: 'Prisma Şapka', suffix: '', shape: 'cap', basePrice: 390, variants: 'size', options: ['Siyah', 'Beyaz', 'Kırmızı', 'Mor'] },
    ],
  },
]

const VARIANTS: Record<VariantKind, { label: string; options: { label: string; factor: number }[] }> = {
  pack: {
    label: 'Miktar',
    options: [
      { label: '1 Adet', factor: 1 },
      { label: '3 Adet', factor: 2.85 },
      { label: '5 Adet', factor: 4.6 },
      { label: '12 Adet', factor: 10.5 },
    ],
  },
  weight: {
    label: 'Ağırlık',
    options: [
      { label: '500 g', factor: 1 },
      { label: '1000 g', factor: 1.8 },
    ],
  },
  size: {
    label: 'Beden',
    options: [
      { label: 'Küçük', factor: 1 },
      { label: 'Orta', factor: 1 },
      { label: 'Büyük', factor: 1.1 },
    ],
  },
  single: { label: 'Seçenek', options: [{ label: 'Tek Seçenek', factor: 1 }] },
}

const DRINK_NOTES = [
  'Ürün çeşitli ve dengeli beslenmenin yerine geçmez.',
  'Serin ve kuru yerde, doğrudan güneş ışığından uzakta saklayın.',
  'Tavsiye edilen tüketim tarihi ve parti numarası ambalajın üzerindedir.',
]
const GEAR_NOTES = ['İlk kullanımdan önce ılık su ve yumuşak bir bezle temizleyin.', 'Renkler ekran ayarlarına göre küçük farklılıklar gösterebilir.']

function write(path: string, content: string) {
  mkdirSync(join(path, '..'), { recursive: true })
  writeFileSync(path, content)
}
const writeJson = (name: string, value: object) => write(join(DATA, name), `${JSON.stringify(value, null, 2)}\n`)

function palette(option: string): [string, string, string] {
  const colors = FLAVOURS[option] ?? COLORS[option]
  if (!colors) throw new Error(`Renk tanımı eksik: ${option}`)
  return colors
}

// ---------------------------------------------------------------- Ürünler
rmSync(IMAGES, { recursive: true, force: true })

const products: Product[] = []
const artBySlug = new Map<string, PackArt>()

for (const category of CATEGORIES) {
  for (const line of category.lines) {
    for (const option of line.options) {
      const index = products.length
      const name = [line.title, option, line.suffix].filter(Boolean).join(' ')
      const slug = slugify(name)
      const [from, to, accent] = palette(option)
      const art: PackArt = { shape: line.shape, from, to, accent, brand: line.brand, label: option }
      artBySlug.set(slug, art)

      const images = productImages(art).map((svg, i) => {
        write(join(IMAGES, 'products', `${slug}-${i + 1}.svg`), svg)
        const alt = [name, `${name}, yakın plan`, `${name}, üçlü görünüm`][i] ?? name
        return { src: `/images/products/${slug}-${i + 1}.svg`, alt }
      })

      const discount = random() < 0.35 ? between(1, 6) * 5 : 0
      const soldOut = random() < 0.1
      const { label, options } = VARIANTS[line.variants]
      const variants = options.map((variant, i): ProductVariant => {
        const listPrice = Math.round(line.basePrice * variant.factor)
        const stock = soldOut || (options.length > 1 && i > 0 && random() < 0.12) ? 0 : between(4, 60)
        return { id: `v${i + 1}`, label: variant.label, price: Math.round(listPrice * (1 - discount / 100)), listPrice, stock }
      })

      const isGear = line.brand === 'DEPOMATA' || ['flask', 'cap'].includes(line.shape)
      products.push({
        id: `p${String(index + 1).padStart(3, '0')}`,
        slug,
        name,
        brandSlug: slugify(line.brand),
        brandName: line.brand,
        categorySlug: slugify(category.name),
        categoryName: category.name,
        description: [
          isGear ? `${name}, antrenmanda ve günlük kullanımda pratiklik için tasarlandı.` : `${option} aromalı ${line.title}. ${category.description}`,
          ...(isGear ? GEAR_NOTES : DRINK_NOTES),
        ],
        images,
        variantLabel: label,
        variants,
        rating: 0,
        reviewCount: 0,
        barcode: `869${String(1_000_000_000 + index * 7919).slice(0, 10)}`,
        salesRank: between(1, 999),
        createdAt: new Date(Date.UTC(2026, 0, 305 - index * 2, 9)).toISOString(),
      })
    }
  }
}

// ---------------------------------------------------------------- Örnek yorumlar
const REVIEW_TEXTS: [rating: number, title: string, text: string][] = [
  [5, 'Beklediğimden iyi', 'Paketleme özenliydi, ürün açıklamadaki gibi geldi.'],
  [5, 'Tekrar alırım', 'İkinci siparişim, yine memnun kaldım.'],
  [4, 'Güzel', 'Genel olarak beğendim, kargo bir gün gecikti.'],
  [5, '', 'Spor çantamın değişmez parçası oldu.'],
  [4, 'Fiyatına göre iyi', 'İndirimdeyken almak mantıklı.'],
  [3, 'Fena değil', 'Bana biraz yoğun geldi ama kalitesi iyi.'],
  [5, 'Çok beğendik', 'Evde herkes sevdi.'],
  [2, 'Bana göre değil', 'Beklentimi karşılamadı.'],
]
const AUTHORS = ['A. Y.', 'M. D.', 'S. K.', 'E. T.', 'B. A.', 'C. Ö.', 'D. Ş.', 'Z. G.']

const reviews: CatalogReview[] = []
for (const [index, product] of products.entries()) {
  const count = index % 11 === 0 ? 0 : between(1, 9)
  let sum = 0
  for (let i = 0; i < count; i++) {
    const [rating, title, text] = REVIEW_TEXTS[random() < 0.7 ? between(0, 4) : between(0, 7)]!
    sum += rating
    reviews.push({
      id: `${product.id}-r${i + 1}`,
      productId: product.id,
      rating,
      title,
      text,
      author: AUTHORS[between(0, AUTHORS.length - 1)]!,
      createdAt: new Date(Date.UTC(2026, between(8, 10), between(1, 28), 12)).toISOString(),
    })
  }
  product.reviewCount = count
  product.rating = count ? Math.round((sum / count) * 100) / 100 : 0
}

// ---------------------------------------------------------------- Kategori ve markalar
const categories: Category[] = CATEGORIES.map((category) => {
  const slug = slugify(category.name)
  const own = products.filter((p) => p.categorySlug === slug)
  return { slug, name: category.name, description: category.description, image: own[0]!.images[0]!.src, productCount: own.length }
})
const brands: Brand[] = BRANDS.map((brand) => {
  const slug = slugify(brand.name)
  return { slug, ...brand, productCount: products.filter((p) => p.brandSlug === slug).length }
})

// ---------------------------------------------------------------- Banner ve kampanya görselleri
const packsOf = (...slugs: string[]) =>
  slugs.map((slug) => {
    const art = artBySlug.get(slug)
    if (!art) throw new Error(`Sahne ürünü bulunamadı: ${slug}`)
    return art
  })
const hydration = (...flavours: string[]) => packsOf(...flavours.map((f) => slugify(`Prisma Hydration ${f} 500 ml`)))

function sceneFile(name: string, options: Parameters<typeof scene>[0]): string {
  write(join(IMAGES, 'scenes', `${name}.svg`), scene(options))
  return `/images/scenes/${name}.svg`
}

const heroScenes = [
  { id: 'hero-1', from: '#0b61c4', to: '#5fd0ff', headline: ['SERİNLİĞİ', 'YENİDEN', 'KEŞFET'], packs: hydration('Mavi Serinlik', 'Kar Topu', 'Mavi Ahududu', 'Buzlu Lolipop'), href: '/tum-urunler' },
  { id: 'hero-2', from: '#160b38', to: '#7c3aed', headline: ['GECE', 'YARISI', 'SERİSİ'], packs: hydration('Gece Yarısı', 'Üzüm Buzu', 'Mavi Ahududu'), href: '/kategori/hidrasyon-icecekleri' },
  { id: 'hero-3', from: '#d3134a', to: '#ffb238', headline: ['YAZ', 'BİTMESİN'], packs: hydration('Çilek Karpuz', 'Tropik Fırtına', 'Portakal Mango', 'Limon Misket'), href: '/kampanyalar' },
]
const banners: Banner[] = heroScenes.map((s) => ({
  id: s.id,
  placement: 'hero',
  image: sceneFile(s.id, { ...s, width: 2000, height: 800, textAt: 'left' }),
  mobileImage: sceneFile(`${s.id}-mobil`, { ...s, packs: s.packs.slice(0, 3), width: 800, height: 880, textAt: 'top' }),
  alt: s.headline.join(' ').toLocaleLowerCase('tr-TR'),
  href: s.href,
  buttonLabel: 'ALIŞVERİŞE BAŞLA',
}))

const squares = [
  { id: 'kategori-1', from: '#2f7bff', to: '#0a2fa8', headline: ['MAVİ AHUDUDU'], packs: hydration('Mavi Ahududu'), href: '/urun/prisma-hydration-mavi-ahududu-500-ml', buttonLabel: null },
  { id: 'kategori-2', from: '#111111', to: '#4b5563', headline: ['ENERJİNİ SEÇ'], packs: packsOf('prisma-energy-limon-misket-330-ml', 'prisma-energy-cilek-karpuz-330-ml', 'prisma-energy-mavi-ahududu-330-ml'), href: '/kategori/enerji-icecekleri', buttonLabel: 'ALIŞVERİŞE BAŞLA' },
  { id: 'kategori-3', from: '#15803d', to: '#84cc16', headline: ['TAKIM PAKETİ'], packs: packsOf('prisma-takim-paketi-limon-misket-12-adet'), href: '/kategori/avantajli-paketler', buttonLabel: null },
]
for (const s of squares) {
  banners.push({ id: s.id, placement: 'category', image: sceneFile(s.id, { ...s, width: 900, height: 900, textAt: 'top' }), mobileImage: null, alt: s.headline.join(' ').toLocaleLowerCase('tr-TR'), href: s.href, buttonLabel: s.buttonLabel })
}

const gallery = [
  { id: 'galeri-1', width: 1200, height: 640, from: '#f0561d', to: '#ffb238', headline: ['HER AN', 'YANINDA'], packs: hydration('Tropik Fırtına', 'Portakal Mango', 'Çilek Karpuz'), textAt: 'top' as const, safeWidth: 440, href: '/tum-urunler' },
  { id: 'galeri-2', width: 1000, height: 1080, from: '#5c79d6', to: '#c7f3ff', headline: ['KAR TOPU'], packs: hydration('Kar Topu', 'Mavi Serinlik'), textAt: 'top' as const, safeWidth: 720, href: '/urun/prisma-hydration-kar-topu-500-ml' },
  { id: 'galeri-3', width: 640, height: 640, from: '#4c1d95', to: '#0f0a1f', headline: ['GECE YARISI'], packs: hydration('Gece Yarısı'), textAt: 'top' as const, safeWidth: 420, href: '/urun/prisma-hydration-gece-yarisi-500-ml' },
  { id: 'galeri-4', width: 640, height: 640, from: '#4aa8ff', to: '#d92b4b', headline: ['BUZLU LOLİPOP'], packs: hydration('Buzlu Lolipop'), textAt: 'top' as const, safeWidth: 420, href: '/urun/prisma-hydration-buzlu-lolipop-500-ml' },
]
for (const g of gallery) {
  banners.push({ id: g.id, placement: 'gallery', image: sceneFile(g.id, g), mobileImage: null, alt: g.headline.join(' ').toLocaleLowerCase('tr-TR'), href: g.href, buttonLabel: null })
}

// Takım sayfasının görselleri (metinleri utils/infoPages.ts içinde)
const team = { from: '#0b0b0b', to: '#6d28d9', headline: ['TEAM+', 'SPORCULAR'], packs: hydration('Mavi Serinlik', 'Çilek Karpuz', 'Tropik Fırtına', 'Gece Yarısı') }
sceneFile('takim-hero', { ...team, width: 2000, height: 800, textAt: 'left' })
sceneFile('takim-hero-mobil', { ...team, packs: team.packs.slice(0, 3), width: 800, height: 880, textAt: 'top' })
sceneFile('takim-1', { width: 1200, height: 640, from: '#0f766e', to: '#2dd4bf', headline: ['DENİZ'], packs: hydration('Mavi Serinlik'), textAt: 'top', safeWidth: 440 })
sceneFile('takim-2', { width: 1000, height: 1080, from: '#dc2626', to: '#7f1d1d', headline: ['EKİN'], packs: hydration('Çilek Karpuz'), textAt: 'top', safeWidth: 720 })
sceneFile('takim-3', { width: 640, height: 640, from: '#f472b6', to: '#fb923c', headline: ['RÜZGÂR'], packs: hydration('Tropik Fırtına'), textAt: 'top', safeWidth: 420 })
sceneFile('takim-4', { width: 640, height: 640, from: '#be185d', to: '#4c1d95', headline: ['UMUT'], packs: hydration('Gece Yarısı'), textAt: 'top', safeWidth: 420 })

const isDiscounted = (p: Product) => p.variants[0]!.price < p.variants[0]!.listPrice
const campaignScenes = [
  { slug: 'sezon-indirimi', title: 'Sezon İndirimi', summary: 'Seçili ürünlerde %30’a varan indirim.', from: '#be123c', to: '#fb7185', headline: ['SEZON', 'İNDİRİMİ'], packs: hydration('Çilek Karpuz', 'Buzlu Lolipop'), endsAt: '2027-01-31', pick: isDiscounted },
  { slug: 'takimca-ic', title: 'Takımca İç', summary: 'Karma koliler ve hoş geldin paketleri bir arada.', from: '#14532d', to: '#4ade80', headline: ['TAKIMCA', 'İÇ'], packs: hydration('Limon Misket', 'Mavi Serinlik'), endsAt: '2027-02-28', pick: (p: Product) => p.categorySlug === 'avantajli-paketler' },
  { slug: 'antrenman-sonrasi', title: 'Antrenman Sonrası', summary: 'Protein içecekleri ve barlardan oluşan seçki.', from: '#3b0764', to: '#a855f7', headline: ['ANTRENMAN', 'SONRASI'], packs: packsOf('kinetra-protein-shake-cikolata-330-ml', 'kinetra-protein-shake-vanilya-330-ml'), endsAt: '2027-03-15', pick: (p: Product) => p.categorySlug.startsWith('protein-') },
  { slug: 'donanimini-tamamla', title: 'Donanımını Tamamla', summary: 'Matara, havlu, çanta ve şapkalar.', from: '#0f172a', to: '#64748b', headline: ['DONANIMINI', 'TAMAMLA'], packs: packsOf('depomata-celik-matara-lacivert-750-ml', 'prisma-spor-matara-kirmizi-1-l'), endsAt: '2027-03-31', pick: (p: Product) => ['mataralar', 'spor-aksesuarlari'].includes(p.categorySlug) },
]
const campaigns: Campaign[] = campaignScenes.map((c) => ({
  slug: c.slug,
  title: c.title,
  summary: c.summary,
  image: sceneFile(`kampanya-${c.slug}`, { ...c, width: 1600, height: 560, textAt: 'left' }),
  mobileImage: sceneFile(`kampanya-${c.slug}-mobil`, { ...c, width: 800, height: 600, textAt: 'top' }),
  endsAt: `${c.endsAt}T20:59:59.000Z`,
  productSlugs: products.filter(c.pick).map((p) => p.slug),
}))

const shippingMethods: ShippingMethod[] = [
  { id: 'standart', name: 'Standart Kargo', description: '2-4 iş günü içinde teslim', price: 0 },
  { id: 'hizli', name: 'Hızlı Kargo', description: 'Ertesi iş günü teslim', price: 79 },
  { id: 'randevulu', name: 'Randevulu Teslimat', description: 'Seçtiğiniz gün 18.00-22.00 arası', price: 119 },
]
const coupons: Coupon[] = [
  { code: 'PRISMA10', percent: 10, minTotal: 0 },
  { code: 'TAKIM15', percent: 15, minTotal: 1500 },
]

// ---------------------------------------------------------------- Dosyaları yaz
write(join(IMAGES, 'logo-dark.svg'), logo('#000000'))
write(join(IMAGES, 'logo-light.svg'), logo('#ffffff'))
write(join(ROOT, 'public', 'favicon.svg'), favicon())
for (const [name, icon] of Object.entries(featureIcons)) write(join(IMAGES, 'icons', `${name}.svg`), icon)

writeJson('products.json', products)
writeJson('reviews.json', reviews)
writeJson('categories.json', categories)
writeJson('brands.json', brands)
writeJson('banners.json', banners)
writeJson('campaigns.json', campaigns)
writeJson('shipping-methods.json', shippingMethods)
writeJson('coupons.json', coupons)

console.log(`${products.length} ürün, ${categories.length} kategori, ${brands.length} marka, ${reviews.length} yorum üretildi.`)
