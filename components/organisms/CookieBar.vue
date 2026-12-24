<script setup lang="ts">
/** ORGANİZMA: çerez bildirimi. Sunucu tercihi bilemediği için yalnızca mount sonrası görünür. */
const KEY = 'prisma-cookie-notice'
const visible = ref(false)
onMounted(() => (visible.value = !readStorage(KEY, false)))

function accept() {
  visible.value = false
  writeStorage(KEY, true)
}
</script>

<template>
  <div v-if="visible" class="cookie-bar" role="region" aria-label="Çerez bildirimi">
    <p>
      Sepetiniz ve oturumunuz için tarayıcınızda veri saklıyoruz. Ayrıntılar
      <BaseLink to="/gizlilik-politikasi" class="cookie-bar__link">Gizlilik Politikası</BaseLink> sayfasında.
    </p>
    <button type="button" class="cookie-bar__accept" @click="accept">Anladım</button>
  </div>
</template>

<style scoped>
.cookie-bar {
  position: fixed;
  right: 30px;
  bottom: 30px;
  z-index: var(--z-cookie);
  display: flex;
  flex-direction: column;
  width: 300px;
  padding: 15px;
  font-size: 14px;
  line-height: 21px;
  color: #fff;
  background-color: rgba(0, 0, 0, 0.85);
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.12);
  opacity: 0.86;
}

.cookie-bar__link {
  text-decoration: underline;
}

.cookie-bar__accept {
  align-self: flex-end;
  margin-top: 8px;
  font-size: 14px;
  color: #fff;
  text-decoration: underline;
}

@media (max-width: 650px) {
  .cookie-bar {
    right: 10px;
    bottom: 20px;
    font-size: 13px;
  }
}
</style>
