<script setup lang="ts">
/** ATOM: bağlantı. Dış adresler yeni sekmede açılır. */
const props = defineProps<{ to: string }>()
const isExternal = computed(() => /^https?:\/\//.test(props.to))
</script>

<template>
  <NuxtLink :to="to" :target="isExternal ? '_blank' : undefined"><slot /></NuxtLink>
</template>
