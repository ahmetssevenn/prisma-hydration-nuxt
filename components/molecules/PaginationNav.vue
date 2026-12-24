<script setup lang="ts">
/** MOLEKÜL: sayfa numaraları. Atom: BaseIcon. */
const props = defineProps<{ page: number; totalPages: number }>()
defineEmits<{ select: [page: number] }>()

/** İlk, son ve bulunulan sayfanın komşuları; aradaki boşluklar null ("…") olur */
const pages = computed(() => {
  const numbers = Array.from({ length: props.totalPages }, (_, i) => i + 1).filter((n) => n === 1 || n === props.totalPages || Math.abs(n - props.page) <= 1)
  return numbers.flatMap((n, i) => (i > 0 && n - numbers[i - 1]! > 1 ? [null, n] : [n]))
})
</script>

<template>
  <nav v-if="totalPages > 1" class="pagination" aria-label="Sayfalar">
    <button type="button" aria-label="Önceki sayfa" :disabled="page <= 1" @click="$emit('select', page - 1)"><BaseIcon name="fa-arrow-left" :size="14" /></button>
    <template v-for="(number, i) in pages" :key="i">
      <button v-if="number" type="button" :class="{ 'is-active': number === page }" :aria-current="number === page ? 'page' : undefined" @click="$emit('select', number)">{{ number }}</button>
      <span v-else>…</span>
    </template>
    <button type="button" aria-label="Sonraki sayfa" :disabled="page >= totalPages" @click="$emit('select', page + 1)"><BaseIcon name="fa-arrow-right" :size="14" /></button>
  </nav>
</template>

<style scoped>
.pagination {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.pagination button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  font-size: 14px;
  font-weight: 600;
  color: #585d6b;
  border: 1px solid #ececec;
  border-radius: 4px;
}

.pagination button.is-active {
  color: #000;
  border-color: #000;
}

.pagination button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>
