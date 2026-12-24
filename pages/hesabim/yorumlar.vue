<script setup lang="ts">
/** SAYFA: kullanıcının yazdığı yorumlar. */
useHead({ title: 'Yorumlarım' })
const toast = useToast()
const { items: reviews, status, error, refresh, remove } = useUserCollection('reviews')

async function onRemove(id: string) {
  try {
    await remove(id)
    toast.info('Yorum silindi.')
  } catch (reason) {
    toast.error(errorMessage(reason))
  }
}
</script>

<template>
  <section>
    <h1 class="page-title">Yorumlarım</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="status !== 'success' && !reviews.length" />
    <EmptyState v-else-if="!reviews.length" icon="message" title="Henüz yorum yazmadınız" text="Ürün sayfasındaki “Yorum Yap” düğmesiyle değerlendirebilirsiniz." action-label="ÜRÜNLERE GÖZ AT" />
    <div v-else class="my-reviews">
      <ReviewCard v-for="review in reviews" :key="review.id" :rating="review.rating" :title="review.title" :text="review.text" :author="review.author" :created-at="review.createdAt">
        <p class="my-reviews__actions">
          <BaseLink :to="`/urun/${review.productSlug}`">{{ review.productName }}</BaseLink>
          <button type="button" @click="onRemove(review.id)">Sil</button>
        </p>
      </ReviewCard>
    </div>
  </section>
</template>

<style scoped>
.my-reviews {
  display: grid;
  gap: 16px;
}

.my-reviews__actions {
  display: flex;
  justify-content: space-between;
  margin-top: 12px;
  font-size: 13px;
  text-decoration: underline;
}
</style>
