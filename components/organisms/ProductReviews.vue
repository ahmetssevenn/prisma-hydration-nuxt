<script setup lang="ts">
/**
 * ORGANİZMA: ürün yorumları. Katalogla gelen örnek yorumlar (Express) ile kullanıcıların
 * yazdığı yorumlar (Firestore) tek listede gösterilir.
 */
import type { CatalogReview, Product, Review } from '~/types'

const props = defineProps<{ product: Product; catalogReviews: CatalogReview[] }>()
const PER_PAGE = 5

const { $backend } = useNuxtApp()
const auth = useAuthStore()
const ui = useUiStore()
const toast = useToast()

const { data: userReviews, refresh } = useAsyncData(
  () => `reviews:${props.product.id}`,
  async (): Promise<Review[]> => (await $backend()).findDocuments('reviews', 'productId', props.product.id),
  { server: false, default: () => [] },
)
const reviews = computed(() => [...userReviews.value, ...props.catalogReviews].sort((a, b) => b.createdAt.localeCompare(a.createdAt)))
const average = computed(() => (reviews.value.length ? reviews.value.reduce((sum, r) => sum + r.rating, 0) / reviews.value.length : 0))

const page = ref(1)
const totalPages = computed(() => Math.ceil(reviews.value.length / PER_PAGE))
const visible = computed(() => reviews.value.slice((page.value - 1) * PER_PAGE, page.value * PER_PAGE))

const isFormOpen = ref(false)
async function openForm() {
  await auth.init()
  if (auth.isLoggedIn) isFormOpen.value = !isFormOpen.value
  else ui.open('login')
}

async function save(input: Pick<Review, 'rating' | 'title' | 'text'>) {
  if (!auth.user) return
  if (!auth.profile) await auth.loadProfile(auth.user.uid)
  const { firstName = '', lastName = '' } = auth.profile ?? {}
  // Kimlik kullanıcı + ürün olduğu için aynı ürüne ikinci yorum öncekini günceller.
  const id = `${auth.user.uid}_${props.product.id}`
  const review: Review = {
    id,
    uid: auth.user.uid,
    productId: props.product.id,
    productName: props.product.name,
    productSlug: props.product.slug,
    author: [firstName, lastName && `${lastName[0]}.`].filter(Boolean).join(' ') || 'Üye',
    createdAt: new Date().toISOString(),
    ...input,
  }
  await (await $backend()).setDocument('reviews', id, review)
  isFormOpen.value = false
  page.value = 1
  toast.success('Yorumunuz yayınlandı.')
  await refresh()
}
</script>

<template>
  <section class="container reviews">
    <div class="reviews__head">
      <h2>Yorumlar</h2>
      <button type="button" :aria-expanded="isFormOpen" @click="openForm"><BaseIcon name="message" :size="20" /> Yorum Yap</button>
    </div>
    <ReviewForm v-if="isFormOpen" :save="save" />
    <template v-if="reviews.length">
      <div class="reviews__summary"><StarRating :rating="Math.round(average * 100) / 100" :size="18" color="#000" /> {{ reviews.length }} değerlendirmeye göre</div>
      <div class="reviews__list"><ReviewCard v-for="review in visible" :key="review.id" v-bind="{ rating: review.rating, title: review.title, text: review.text, author: review.author, createdAt: review.createdAt }" /></div>
      <PaginationNav :page="page" :total-pages="totalPages" class="reviews__pagination" @select="page = $event" />
    </template>
    <p v-else class="reviews__empty">Bu ürün için henüz yorum yapılmamış.</p>
  </section>
</template>

<style scoped>
.reviews {
  margin-top: 64px;
  margin-bottom: 32px;
  padding: 0 16px;
}

.reviews__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.reviews__head h2 {
  font-size: 20px;
  font-weight: 500;
  letter-spacing: 0.05em;
}

.reviews__head button {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
  text-decoration: underline;
}

.reviews__summary {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #6b6b6b;
}

.reviews__list {
  display: grid;
  gap: 16px;
  margin-top: 16px;
}

.reviews__pagination {
  justify-content: flex-end;
  margin-top: 16px;
}

.reviews__empty {
  margin-top: 16px;
}
</style>
