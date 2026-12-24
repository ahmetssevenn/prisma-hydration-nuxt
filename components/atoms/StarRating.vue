<script setup lang="ts">
/** ATOM: 0-5 arası puanı yıldızlarla gösterir; küsuratlı yıldız kısmen dolar. */
import { icons } from '~/utils/icons'

const props = withDefaults(defineProps<{ rating: number; size?: number; color?: string }>(), {
  size: 16,
  color: 'var(--star-color, var(--color-star))',
})

const gradientId = `star-${useId()}`
const fills = computed(() => Array.from({ length: 5 }, (_, i) => Math.min(Math.max(props.rating - i, 0), 1)))
const partial = computed(() => `${Math.round((fills.value.find((fill) => fill > 0 && fill < 1) ?? 0) * 100)}%`)

function fillOf(fill: number): string {
  if (fill === 1) return props.color
  return fill === 0 ? 'var(--color-star-empty)' : `url(#${gradientId})`
}
</script>

<template>
  <span class="star-rating" role="img" :aria-label="`5 üzerinden ${rating} puan`" :style="{ '--star-size-default': `${size}px` }">
    <svg class="star-rating__defs" aria-hidden="true">
      <defs>
        <linearGradient :id="gradientId">
          <stop :offset="partial" :style="{ stopColor: color }" />
          <stop :offset="partial" :style="{ stopColor: 'var(--color-star-empty)' }" />
        </linearGradient>
      </defs>
    </svg>
    <svg v-for="(fill, i) in fills" :key="i" :viewBox="icons.star.viewBox" class="star-rating__svg" aria-hidden="true">
      <path :d="icons.star.paths[0]" :style="{ fill: fillOf(fill) }" />
    </svg>
  </span>
</template>

<style scoped>
.star-rating {
  position: relative;
  display: inline-flex;
  gap: 2px;
}

.star-rating__defs {
  position: absolute;
  width: 0;
  height: 0;
}

/* Üst bileşen --star-size verirse o, yoksa size prop'u geçerlidir */
.star-rating__svg {
  width: var(--star-size, var(--star-size-default));
  height: var(--star-size, var(--star-size-default));
}
</style>
