<script setup lang="ts">
/** MOLEKÜL: sıralama seçenekleri. */
import type { SelectOption } from '~/types'

defineProps<{ options: SelectOption[]; selected: string }>()
defineEmits<{ select: [value: string] }>()
</script>

<template>
  <div class="sort-tabs" role="group" aria-label="Sıralama">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      class="sort-tabs__item"
      :class="{ 'is-active': selected === option.value }"
      :aria-pressed="selected === option.value"
      @click="$emit('select', option.value)"
    >
      {{ option.label }}
    </button>
  </div>
</template>

<style scoped>
.sort-tabs {
  display: flex;
  flex-wrap: wrap;
  width: 91.666667%;
}

/* Orijinal .sort-item kuralı */
.sort-tabs__item {
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 500;
  line-height: 21px;
  color: #232323;
  text-align: left;
  border-bottom: 2px solid transparent;
  transition: all 0.3s;
}

.sort-tabs__item:hover,
.sort-tabs__item.is-active {
  color: #232323;
  background-color: #f2f2f2;
  border-bottom: 2px solid #232323;
}
</style>
