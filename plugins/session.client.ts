/**
 * Oturum, sepet ve favoriler hidrasyon bittikten sonra yüklenir. Böylece sunucunun
 * ürettiği HTML (misafir görünümü) ile tarayıcının ilk render'ı birebir aynı kalır.
 */
export default defineNuxtPlugin(() => {
  onNuxtReady(async () => {
    await useCartStore().init()
    await useFavoritesStore().init()
  })
})
