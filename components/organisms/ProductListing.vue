<script setup lang="ts">
/**
 * ORGANİZMA: başlık, arama, sıralama, filtre, ızgara ve sayfalamadan oluşan listeleme bölümü.
 * Tüm ürünler, kategori, marka, kampanya ve arama sayfaları bunu paylaşır; `scope` sayfanın sabit filtresidir.
 */
import type { ProductQuery } from '~/types'

const props = withDefaults(defineProps<{ title: string; scope?: ProductQuery; hideSearch?: boolean }>(), { scope: () => ({}) })

const ui = useUiStore()
const { query, data, status, error, refresh, setParams, selectedBrands, toggleBrand, activeFilterCount, clearFilters } = useProductListing(() => props.scope)

const columns = ref<3 | 4>(4)
const mobileColumns = ref<1 | 2>(2)
const isSortOpen = ref(false)
const isNarrow = useMediaQuery('(max-width: 639px)')

// Yazma bitince adrese yansıt
const searchText = ref(query.value.q ?? '')
const debouncedSearch = useDebounce(searchText, 400)
watch(debouncedSearch, (text) => {
  if (text.trim() !== (query.value.q ?? '')) setParams({ q: text.trim() || undefined })
})

const sort = computed(() => query.value.sort ?? 'newest')
function selectSort(value: string) {
  isSortOpen.value = false
  setParams({ sirala: value })
}
async function selectPage(page: number) {
  await setParams({ sayfa: page > 1 ? page : undefined })
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const filterProps = computed(() => ({
  facets: data.value?.facets ?? { categories: [], brands: [], price: { min: 0, max: 0 } },
  selectedBrands: selectedBrands.value,
  minPrice: query.value.minPrice,
  maxPrice: query.value.maxPrice,
  inStock: query.value.inStock,
  hideBrands: props.scope.brand !== undefined,
}))
const filterEvents = {
  toggleBrand,
  price: (min: string, max: string) => setParams({ min: min || undefined, max: max || undefined }),
  stock: (value: boolean) => setParams({ stok: value ? '1' : undefined }),
  clear: clearFilters,
}
</script>

<template>
  <section class="container category-template">
    <div class="category-template__heading">
      <h1 class="category-template__title">{{ title }}</h1>
      <span class="category-template__count" aria-live="polite">{{ data?.meta.total ?? 0 }} ürün</span>
    </div>

    <div class="category-template__mobile-bar">
      <button type="button" class="category-template__mobile-item is-template" aria-label="Görünümü değiştir" @click="mobileColumns = mobileColumns === 2 ? 1 : 2">
        <BaseIcon name="columns" :size="20" class="category-template__columns-icon" />
      </button>
      <button type="button" class="category-template__mobile-item" @click="ui.open('filters')">
        <BaseIcon name="filter-feather" :size="20" /><span>Filtrele{{ activeFilterCount ? ` (${activeFilterCount})` : '' }}</span>
      </button>
      <button type="button" class="category-template__mobile-item is-last" :aria-expanded="isSortOpen" @click="isSortOpen = !isSortOpen">
        <BaseIcon name="swap-vert" :size="20" /><span>Sırala</span>
      </button>
    </div>
    <div v-if="isSortOpen" class="category-template__mobile-sort"><SortTabs :options="SORT_OPTIONS" :selected="sort" @select="selectSort" /></div>

    <div class="category-template__toolbar">
      <div class="category-template__search">
        <div v-if="!hideSearch" class="category-template__search-inner">
          <BaseInput v-model="searchText" variant="underline" type="search" placeholder="Ne aramıştınız?" aria-label="Bu listede ara" />
        </div>
      </div>
      <div class="category-template__sort">
        <SortTabs :options="SORT_OPTIONS" :selected="sort" @select="selectSort" />
        <div class="category-template__layout">
          <button type="button" class="category-template__layout-btn" :class="{ 'is-active': columns === 3 }" :aria-pressed="columns === 3" aria-label="3'lü görünüm" @click="columns = 3"><BaseIcon name="grid-two" :size="18" /></button>
          <button type="button" class="category-template__layout-btn" :class="{ 'is-active': columns === 4 }" :aria-pressed="columns === 4" aria-label="4'lü görünüm" @click="columns = 4"><BaseIcon name="grid-three" :size="18" /></button>
        </div>
      </div>
    </div>

    <div class="category-template__body">
      <aside class="category-template__filters" aria-label="Filtreler"><FilterPanel v-bind="filterProps" v-on="filterEvents" /></aside>
      <div class="category-template__main">
        <ErrorState v-if="error" @retry="refresh()" />
        <EmptyState v-else-if="data && !data.data.length" title="Ürün bulunamadı" text="Farklı bir kelime deneyin veya filtreleri temizleyin." action-label="TÜM ÜRÜNLER" />
        <ProductGrid v-else :products="data?.data ?? []" :columns="isNarrow ? mobileColumns : columns" :loading="status === 'pending' || !data" />
        <PaginationNav v-if="data && !error" class="category-template__pagination" :page="data.meta.page" :total-pages="data.meta.totalPages" @select="selectPage" />
      </div>
    </div>

    <ClientOnly>
      <Teleport to="body">
        <Transition name="dialog">
          <DialogShell v-if="ui.panel === 'filters'" title="Filtrele" side="left" :width="340" @close="ui.close()">
            <FilterPanel v-bind="filterProps" v-on="filterEvents" />
            <template #footer><BaseButton variant="black" size="lg" block @click="ui.close()">{{ data?.meta.total ?? 0 }} ürünü göster</BaseButton></template>
          </DialogShell>
        </Transition>
      </Teleport>
    </ClientOnly>
  </section>
</template>

<style scoped>
.category-template {
  position: relative;
  margin-bottom: 32px;
}

/* Başlık satırı: mt-8 mb-4 px-4 */
.category-template__heading {
  display: flex;
  flex-direction: row;
  align-items: center;
  margin: 32px 0 16px;
  padding: 0 16px;
}

.category-template__title {
  position: relative;
  display: flex;
  align-items: center;
  height: 32px;
  font-size: 30px;
  font-weight: 400;
  line-height: 36px;
  color: #232323;
}

.category-template__count {
  display: flex;
  align-items: flex-end;
  height: 28px;
  margin-left: 20px;
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
  color: #71717a;
}

/* Arama + sıralama satırı */
.category-template__toolbar {
  display: flex;
  flex-direction: row;
}

.category-template__search {
  width: 256px;
}

.category-template__search-inner {
  position: relative;
  padding: 0 16px;
}

.category-template__search-input {
  display: block;
  width: 100%;
  padding: 8px 50px 8px 8px;
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  color: #545454;
  background-color: #fff;
  border: 1px solid #f4f4f4;
  border-radius: 0;
  outline: none;
}

.category-template__search-input::placeholder {
  font-size: 14px;
  color: #838383;
}

.category-template__sort {
  display: flex;
  align-items: center;
  width: calc(100% - 16rem);
  margin: 0 16px;
  background-color: #f7f6f9;
}

/* Izgara görünüm düğmeleri (container'a göre sağdan 24px) */
.category-template__layout {
  position: absolute;
  right: 24px;
  display: flex;
}

.category-template__layout-btn {
  position: relative;
  display: flex;
  align-items: center;
  height: 30px;
  padding: 0;
  color: #484848;
  border: 1px solid #c9c9c9;
  cursor: pointer;
}

.category-template__layout-btn.is-active {
  color: var(--color-primary);
}

.category-template__layout-btn.is-three {
  width: 33px;
  padding-left: 6px;
  border-right: unset;
  border-radius: 2px 0 0 2px;
}

.category-template__layout-btn.is-four {
  justify-content: center;
  width: 35px;
  border-radius: 0 2px 2px 0;
}

.category-template__grid-overlap {
  position: absolute;
  top: 7px;
  left: 12px;
}

.category-template__grid-second {
  margin-left: -1px;
}

/* Filtre + ızgara */
.category-template__body {
  display: flex;
}

.category-template__filters {
  flex-shrink: 0;
}

.category-template__main {
  flex: 1;
  min-width: 0;
  margin-top: 16px;
  padding: 0 16px 16px;
}

.category-template__empty {
  padding: 48px 0;
  font-size: 14px;
  text-align: center;
  color: #555;
}

/* Mobil şerit (orijinal .mobil-filters-bg) */
.category-template__mobile-bar,
.category-template__mobile-sort {
  display: none;
}

@media (max-width: 1100px) {
  .category-template__filters,
  .category-template__sort {
    display: none;
  }

  .category-template__mobile-bar {
    display: flex;
    margin: 0 16px 16px;
    padding: 16px 0;
    background-color: #f4f4f4;
    border-radius: 8px;
  }

  /* Orijinal: w-1/5 + w-2/5 + w-2/5 (kenarlık dahil yüzde genişlik) */
  .category-template__mobile-item {
    display: flex;
    width: 40%;
    align-items: center;
    justify-content: center;
    color: #484848;
    border-right: 1px solid #d8d8d8;
  }

  .category-template__mobile-item span {
    margin-left: 8px;
    font-size: 16px;
    line-height: 24px;
    color: #484848;
  }

  .category-template__columns-icon {
    transform: rotate(90deg);
  }

  .category-template__mobile-item.is-template {
    width: 20%;
  }

  .category-template__mobile-item.is-last {
    border-right: 0;
  }

  .category-template__mobile-sort {
    display: block;
    margin: 0 16px 16px;
  }
}
/* Orijinal: mt-4 sm:mt-8, text-2xl md:text-3xl, h-5 sm:h-6 md:h-7, flex-col sm:flex-row */
@media (max-width: 767px) {
  .category-template__title {
    font-size: 24px;
    line-height: 32px;
  }

  .category-template__count {
    height: 24px;
  }
}

@media (max-width: 639px) {
  .category-template__heading {
    margin-top: 16px;
  }

  .category-template__count {
    height: 20px;
  }

  .category-template__toolbar {
    flex-direction: column;
  }

  .category-template__search {
    width: 100%;
  }
}

@media (max-width: 650px) {
  .category-template__search-input::placeholder {
    font-size: 12px;
  }
}

.category-template__layout-btn {
  justify-content: center;
  width: 34px;
}

.category-template__filters {
  width: 256px;
  padding: 16px;
}

.category-template__pagination {
  margin-top: 32px;
}
</style>
