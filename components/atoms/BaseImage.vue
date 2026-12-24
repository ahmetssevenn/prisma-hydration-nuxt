<script setup lang="ts">
/**
 * ATOM: görsel. `ratio` ("1:1") kutunun oranını korur, `fill` ebeveyni kaplar,
 * `mobileSrc` 650px ve altında kullanılacak görseldir.
 */
const props = withDefaults(
  defineProps<{
    src: string
    alt: string
    mobileSrc?: string | null
    fit?: 'cover' | 'contain'
    ratio?: string
    fill?: boolean
    eager?: boolean
    zoom?: boolean
  }>(),
  { mobileSrc: null, fit: 'cover', ratio: '' },
)

const boxStyle = computed(() => {
  const [width, height] = props.ratio.split(':').map(Number)
  return width && height ? { paddingTop: `${(height / width) * 100}%` } : undefined
})
</script>

<template>
  <span class="base-image" :class="{ 'base-image--fill': fill }" :style="boxStyle">
    <picture>
      <source v-if="mobileSrc" :srcset="mobileSrc" media="(max-width: 650px)" />
      <img
        :src="src"
        :alt="alt"
        :loading="eager ? 'eager' : 'lazy'"
        :fetchpriority="eager ? 'high' : undefined"
        :class="['base-image__img', `fit-${fit}`, { 'is-zoomable': zoom }]"
        draggable="false"
      />
    </picture>
  </span>
</template>

<style scoped>
.base-image {
  position: relative;
  display: block;
  overflow: hidden;
  width: 100%;
}

.base-image--fill {
  position: absolute;
  inset: 0;
}

.base-image__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.fit-cover {
  object-fit: cover;
}

.fit-contain {
  object-fit: contain;
}

.is-zoomable {
  transition: transform 0.4s;
}
</style>
