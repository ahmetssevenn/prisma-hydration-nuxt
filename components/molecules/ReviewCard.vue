<script setup lang="ts">
/** MOLEKÜL: tek yorum. Atom: StarRating. */
defineProps<{ rating: number; title: string; text: string; author: string; createdAt: string }>()
</script>

<template>
  <article class="review-card">
    <StarRating :rating="rating" :size="20" color="#000" />
    <h3 v-if="title">{{ title }}</h3>
    <p class="review-card__meta">{{ formatDate(createdAt) }} · {{ author }}</p>
    <p class="review-card__text">{{ text }}</p>
    <slot />
  </article>
</template>

<style scoped>
.review-card {
  padding: 20px;
  border: 1px solid #ebebeb;
}

.review-card h3 {
  margin-top: 5px;
  font-size: 16px;
  font-weight: 700;
}

.review-card__meta {
  font-size: 12px;
  font-style: italic;
  line-height: 18px;
  color: #6b6b6b;
}

.review-card__text {
  margin-top: 5px;
  font-size: 14px;
  line-height: 21px;
  color: #2b2b2b;
  overflow-wrap: anywhere;
}
</style>
