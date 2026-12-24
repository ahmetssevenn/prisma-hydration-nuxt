<script setup lang="ts">
/** MOLEKÜL: veri alınamadı ekranı ve yeniden deneme. Atom: BaseButton. */
withDefaults(defineProps<{ message?: string }>(), { message: 'Veriler yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin.' })
defineEmits<{ retry: [] }>()
</script>

<template>
  <div class="error-state" role="alert">
    <p>{{ message }}</p>
    <BaseButton variant="black" @click="$emit('retry')">Tekrar dene</BaseButton>
  </div>
</template>

<style scoped>
.error-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 48px 16px;
  font-size: 14px;
  text-align: center;
}
</style>
