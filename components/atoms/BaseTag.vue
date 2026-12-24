<script setup lang="ts">
/** ATOM: durum etiketi (sipariş durumu, kampanya bitişi). */
withDefaults(defineProps<{ tone?: 'neutral' | 'success' | 'warning' }>(), { tone: 'neutral' })
</script>

<template>
  <span class="base-tag" :class="`base-tag--${tone}`"><slot /></span>
</template>

<style scoped>
.base-tag {
  display: inline-block;
  padding: 3px 10px;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
}

.base-tag--neutral {
  color: #232323;
  background-color: #ececec;
}

.base-tag--success {
  color: #155724;
  background-color: #d4edda;
}

.base-tag--warning {
  color: #7a4d00;
  background-color: #fff0cc;
}
</style>
