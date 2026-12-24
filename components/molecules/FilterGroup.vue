<script setup lang="ts">
/** MOLEKÜL: açılıp kapanan filtre başlığı. Atom: BaseIcon. */
defineProps<{ title: string }>()
const isOpen = ref(true)
const id = useId()
</script>

<template>
  <div class="filter-group">
    <button type="button" class="filter-group__head" :aria-expanded="isOpen" :aria-controls="id" @click="isOpen = !isOpen">
      <span>{{ title }}</span>
      <BaseIcon :name="isOpen ? 'chevron-up-bx' : 'chevron-down-bx'" :size="20" />
    </button>
    <div v-show="isOpen" :id="id" class="filter-group__body"><slot /></div>
  </div>
</template>

<style scoped>
.filter-group {
  margin-bottom: 16px;
}

.filter-group__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
}

.filter-group__body {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 16px 0;
  font-size: 12px;
  line-height: 16px;
}
</style>
