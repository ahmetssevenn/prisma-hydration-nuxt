<script setup lang="ts">
/** MOLEKÜL: arama kutusu; Enter ile `search` olayını gönderir. Atomlar: BaseInput, BaseIcon. */
const query = defineModel<string>({ default: '' })
const emit = defineEmits<{ search: [query: string] }>()

function submit() {
  const text = query.value.trim()
  if (text) emit('search', text)
}
</script>

<template>
  <form class="search-bar" role="search" @submit.prevent="submit">
    <BaseInput v-model="query" variant="search" type="search" placeholder="Ne aramıştınız?" aria-label="Ürün ara" autocomplete="off" data-autofocus />
    <span class="search-bar__icon"><BaseIcon name="search" :size="20" color="#555" /></span>
  </form>
</template>

<style scoped>
.search-bar {
  position: relative;
  width: 100%;
}

.search-bar__icon {
  position: absolute;
  top: 50%;
  left: 14px;
  display: flex;
  transform: translateY(-50%);
  pointer-events: none;
}
</style>
