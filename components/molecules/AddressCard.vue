<script setup lang="ts">
/** MOLEKÜL: kayıtlı adresin metin görünümü. */
import type { AddressInput } from '~/types'

defineProps<{ address: AddressInput }>()
</script>

<template>
  <div class="address-card">
    <strong>{{ address.title }}</strong>
    <p>{{ address.fullName }} · {{ address.phone }}</p>
    <p>{{ address.line }}</p>
    <p>{{ address.zip }} {{ address.district }} / {{ address.city }}</p>
    <div v-if="$slots.default" class="address-card__actions"><slot /></div>
  </div>
</template>

<style scoped>
.address-card {
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
}

.address-card strong {
  font-size: 15px;
}

.address-card__actions {
  display: flex;
  gap: 16px;
  margin-top: 12px;
}
</style>
