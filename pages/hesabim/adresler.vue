<script setup lang="ts">
/** SAYFA: kayıtlı adresler. */
useHead({ title: 'Adreslerim' })
const ui = useUiStore()
const toast = useToast()
const { items: addresses, status, error, refresh, remove } = useUserCollection('addresses')

async function onRemove(id: string) {
  try {
    await remove(id)
    toast.info('Adres silindi.')
  } catch (reason) {
    toast.error(errorMessage(reason))
  }
}
</script>

<template>
  <section>
    <h1 class="page-title">Adreslerim</h1>
    <ErrorState v-if="error" @retry="refresh()" />
    <BaseSpinner v-else-if="status !== 'success' && !addresses.length" />
    <template v-else>
      <p v-if="!addresses.length">Kayıtlı adresiniz yok.</p>
      <ul class="addresses">
        <li v-for="address in addresses" :key="address.id">
          <AddressCard :address="address">
            <button type="button" @click="ui.openAddress(address)">Düzenle</button>
            <button type="button" @click="onRemove(address.id)">Sil</button>
          </AddressCard>
        </li>
      </ul>
      <BaseButton variant="black" @click="ui.openAddress()">Yeni adres ekle</BaseButton>
    </template>
  </section>
</template>

<style scoped>
.addresses {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
  margin: 16px 0;
}

.addresses li {
  padding: 16px;
  border: 1px solid #e5e5e5;
}

.addresses button {
  text-decoration: underline;
}
</style>
