<script setup lang="ts">
/** ORGANİZMA: indirim kuponu uygulama. */
const cart = useCartStore()
const api = useApi()
const code = ref('')
const message = ref('')
const loading = ref(false)

async function apply() {
  if (!code.value.trim() || loading.value) return
  loading.value = true
  message.value = ''
  try {
    const coupon = await api.getCoupon(code.value.trim())
    if (cart.totals.subtotal < coupon.minTotal) message.value = `Bu kupon ${formatPrice(coupon.minTotal)} ve üzeri sepetlerde geçerli.`
    else {
      cart.coupon = coupon
      code.value = ''
    }
  } catch (error) {
    message.value = apiErrorMessage(error)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="coupon">
    <p v-if="cart.coupon" class="coupon__active">{{ cart.coupon.code }} uygulandı. <button type="button" @click="cart.coupon = null">Kaldır</button></p>
    <form v-else @submit.prevent="apply">
      <BaseInput v-model="code" placeholder="Kupon kodu" aria-label="Kupon kodu" autocomplete="off" :invalid="!!message" />
      <BaseButton type="submit" variant="dark" size="sm" :disabled="loading">Uygula</BaseButton>
    </form>
    <p v-if="message" class="form-error" role="alert">{{ message }}</p>
  </div>
</template>

<style scoped>
.coupon {
  margin-bottom: 16px;
}

.coupon form {
  display: flex;
}

.coupon__active {
  font-size: 13px;
}

.coupon__active button {
  text-decoration: underline;
}
</style>
