<script setup lang="ts">
/** MOLEKÜL: yıldızlar ve "13 değerlendirme" yazısı. Atom: StarRating. */
withDefaults(defineProps<{ rating: number; count: number; starSize?: number }>(), { starSize: 16 })
</script>

<template>
  <div class="product-rating">
    <StarRating :rating="rating" :size="starSize" />
    <span v-if="count" class="product-rating__count">{{ count }} değerlendirme</span>
  </div>
</template>

<style scoped>
/* Orijinal: satır kırılmaz; dar kartlarda (ör. 1024px'te 6'lı şerit) yıldızlar ve yazı
   kendi içinde alt satıra geçer */
.product-rating {
  display: flex;
  align-items: center;
  min-height: 24px;
  margin-top: -4px;
}

.product-rating__count {
  margin: 4px 0 0 6px;
  letter-spacing: -0.02em;
  font-size: 12px;
  font-weight: 300;
  line-height: 16px;
  color: #000;
}

@media (max-width: 767px) {
  .product-rating {
    flex-direction: column;
    align-items: flex-start;
  }

  .product-rating__count {
    margin-left: 0;
  }
}
</style>
