<script setup lang="ts">
/** ATOM: küçük bilgi kutusu ("Tükendi", sepet sayacı, "%5" indirim). */
withDefaults(defineProps<{ variant?: 'stock' | 'count' | 'discount' }>(), { variant: 'stock' })
</script>

<template>
  <span class="base-badge" :class="`base-badge--${variant}`"><slot /></span>
</template>

<style scoped>
.base-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  background-color: var(--color-primary);
}

.base-badge--stock {
  padding: 5px;
  font-size: 12px;
  line-height: 18px;
  letter-spacing: 0.05em;
}

.base-badge--count {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
}

.base-badge--discount {
  width: 38px;
  height: 38px;
  font-size: 12px;
  font-weight: 900;
}
</style>
