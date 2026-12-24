<script setup lang="ts">
/** ŞABLON: dikkat dağıtmayan ödeme düzeni; üstte logo ve adım göstergesi. */
import { CHECKOUT_STEPS } from '~/utils/siteContent'

const route = useRoute()
const current = computed(() => CHECKOUT_STEPS.findIndex((step) => step.href === route.path))
</script>

<template>
  <div class="checkout-layout">
    <header>
      <div class="container checkout-layout__head">
        <BaseLogo />
        <CheckoutSteps :steps="CHECKOUT_STEPS" :current="current" />
      </div>
    </header>
    <main class="container checkout-layout__content"><slot /></main>
  </div>
</template>

<style scoped>
.checkout-layout header {
  border-bottom: 1px solid var(--color-border);
}

.checkout-layout__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 16px;
}

.checkout-layout__content {
  padding: 32px 16px;
}

@media (max-width: 650px) {
  .checkout-layout__head {
    flex-direction: column;
  }
}
</style>
