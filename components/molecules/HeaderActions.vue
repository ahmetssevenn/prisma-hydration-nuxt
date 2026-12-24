<script setup lang="ts">
/** MOLEKÜL: header'ın sağındaki arama, hesap ve sepet düğmeleri. Atomlar: BaseIcon, BaseBadge. */
withDefaults(defineProps<{ cartCount?: number }>(), { cartCount: 0 })
defineEmits<{ search: []; account: []; cart: [] }>()
</script>

<template>
  <ul class="header-actions">
    <li>
      <button type="button" class="header-actions__btn" aria-label="Ara" @click="$emit('search')"><BaseIcon name="search" :size="25" /></button>
    </li>
    <li>
      <button type="button" class="header-actions__btn" aria-label="Hesabım" @click="$emit('account')"><BaseIcon name="user" :size="25" /></button>
    </li>
    <li>
      <button type="button" class="header-actions__btn" :aria-label="`Sepetim, ${cartCount} ürün`" @click="$emit('cart')"><BaseIcon name="bag" :size="25" /></button>
      <BaseBadge variant="count" class="header-actions__count" aria-hidden="true">{{ cartCount }}</BaseBadge>
    </li>
  </ul>
</template>

<style scoped>
.header-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.header-actions li {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  margin-left: 20px;
  padding: 0;
  cursor: pointer;
}

.header-actions__btn {
  display: flex;
  padding: 0;
}

.header-actions__count {
  position: absolute;
  top: -5px;
  right: -5px;
  pointer-events: none;
}


.header-actions__btn {
  color: var(--color-nav);
}

@media (max-width: 480px) {
  .header-actions li {
    margin-left: 14px;
  }
}
</style>
