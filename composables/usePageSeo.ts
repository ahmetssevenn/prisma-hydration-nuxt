import type { MaybeRefOrGetter } from 'vue'

interface PageSeo {
  title: MaybeRefOrGetter<string>
  description: MaybeRefOrGetter<string>
  image?: MaybeRefOrGetter<string | undefined>
}

/** Herkese açık sayfaların başlık, açıklama ve Open Graph etiketleri */
export function usePageSeo({ title, description, image }: PageSeo) {
  const origin = useRequestURL().origin
  const absoluteImage = () => `${origin}${toValue(image) ?? '/images/scenes/hero-1.svg'}`
  useSeoMeta({
    title: () => toValue(title),
    description: () => toValue(description),
    ogTitle: () => toValue(title) || 'PRISMA',
    ogDescription: () => toValue(description),
    ogImage: absoluteImage,
    ogType: 'website',
    ogLocale: 'tr_TR',
    ogSiteName: 'PRISMA',
    twitterCard: 'summary_large_image',
  })
}
