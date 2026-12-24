/**
 * Render stratejisi routeRules içinde sayfa sayfa tanımlıdır:
 *  - prerender: true → SSG (derleme sırasında statik HTML)
 *  - ssr: false      → CSR (kullanıcıya özel sayfalar)
 *  - ssr: true       → SSR (katalog sayfaları, her istekte sunucuda render)
 */
const STATIC_PAGES = [
  '/hakkimizda',
  '/takim-sporcular',
  '/sss',
  '/iletisim',
  '/gizlilik-politikasi',
  '/iade-kosullari',
  '/kullanim-kosullari',
  '/mesafeli-satis-sozlesmesi',
  '/kvkk-aydinlatma-metni',
  '/ticari-elektronik-ileti-onayi',
]

const CLIENT_PAGES = [
  '/sepet',
  '/odeme/**',
  '/siparis-onayi/**',
  '/siparis-takip',
  '/hesabim',
  '/hesabim/**',
  '/giris',
  '/kayit',
  '/sifre-sifirlama',
]

const SERVER_PAGES = ['/', '/tum-urunler', '/kategori/**', '/urun/**', '/arama', '/markalar', '/marka/**', '/kampanyalar', '/kampanyalar/**']

const rules = (paths: string[], rule: { ssr?: boolean; prerender?: boolean }) =>
  Object.fromEntries(paths.map((path) => [path, rule]))

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  modules: ['@pinia/nuxt'],

  // Bileşen adları klasör öneki almaz: components/atoms/BaseButton.vue → <BaseButton>
  components: [{ path: '~/components', pathPrefix: false }],
  imports: { dirs: ['stores'] },

  css: [
    '@fontsource/poppins/300.css',
    '@fontsource/poppins/400.css',
    '@fontsource/poppins/500.css',
    '@fontsource/poppins/600.css',
    '@fontsource/poppins/700.css',
    '@fontsource/poppins/900.css',
    '~/assets/styles/tokens.css',
    '~/assets/styles/base.css',
  ],

  app: {
    head: {
      htmlAttrs: { lang: 'tr' },
      titleTemplate: '%s | PRISMA',
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  // Değerler .env dosyasından okunur (NUXT_... ve NUXT_PUBLIC_... değişkenleri)
  runtimeConfig: {
    apiBase: 'http://localhost:3001/api',
    public: {
      apiBase: 'http://localhost:3001/api',
      firebaseApiKey: '',
      firebaseAuthDomain: '',
      firebaseProjectId: '',
      firebaseAppId: '',
      firebaseUseEmulator: false,
    },
  },

  routeRules: {
    ...rules(SERVER_PAGES, { ssr: true }),
    ...rules(STATIC_PAGES, { prerender: true }),
    ...rules(CLIENT_PAGES, { ssr: false }),
  },

  // Yalnızca bilgilendirme sayfaları statik üretilir; katalog sayfaları API'ye ihtiyaç duyar.
  nitro: { prerender: { crawlLinks: false, routes: STATIC_PAGES } },

  // Rota adları ve parametreleri de tiplenir: useRoute("urun-slug").params.slug
  experimental: { typedPages: true },

  typescript: { strict: true },
})
