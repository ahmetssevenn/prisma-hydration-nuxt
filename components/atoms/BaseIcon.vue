<script setup lang="ts">
/** ATOM: adı verilen SVG ikonu çizer. Süs amaçlıdır; anlamı saran düğmenin aria-label'ı taşır. */
import { icons } from '~/utils/icons'
import type { IconName } from '~/utils/icons'

const props = withDefaults(defineProps<{ name: IconName; size?: number; color?: string }>(), { size: 24, color: 'currentColor' })
const icon = computed(() => icons[props.name])
</script>

<template>
  <svg
    class="base-icon"
    :viewBox="icon.viewBox"
    :width="size"
    :height="size"
    :fill="icon.stroke ? 'none' : color"
    :stroke="icon.stroke ? color : 'none'"
    :stroke-width="icon.stroke ? 2 : 0"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <rect v-for="(rect, i) in icon.rects ?? []" :key="`r${i}`" v-bind="rect" />
    <path v-for="(d, i) in icon.paths" :key="i" :d="d" />
  </svg>
</template>

<style scoped>
.base-icon {
  flex-shrink: 0;
}
</style>
