<script setup lang="ts">
/** ORGANİZMA: üstten açılan arama paneli; yazdıkça öneri ve ürün gösterir. */
import type { Product, Suggestion } from '~/types'

const emit = defineEmits<{ close: [] }>()
const api = useApi()
const catalog = useCatalogStore()
const root = ref<HTMLElement | null>(null)
useDialog(root, () => emit('close'))

const query = ref('')
const debounced = useDebounce(query)

const { data, status, error, refresh } = useAsyncData(
  'search-overlay',
  async (): Promise<{ products: Product[]; suggestions: Suggestion[] }> => {
    const q = debounced.value.trim()
    if (!q) return { products: catalog.recentProducts.length ? catalog.recentProducts : await api.getBestSellers(), suggestions: [] }
    const [result, suggestions] = await Promise.all([api.search({ q, limit: 10 }), api.getSuggestions(q)])
    return { products: result.data, suggestions: suggestions.filter((s) => s.type !== 'product') }
  },
  { server: false, watch: [debounced] },
)
const heading = computed(() => (debounced.value.trim() ? 'Sonuçlar' : catalog.recentProducts.length ? 'Son baktıklarınız' : 'Çok satanlar'))

async function goToResults(q: string) {
  emit('close')
  await navigateTo({ path: '/arama', query: { q } })
}
</script>

<template>
  <div ref="root" class="search-overlay" role="dialog" aria-modal="true" aria-label="Ürün ara" tabindex="-1">
    <div class="search-overlay__panel">
      <div class="search-overlay__head">
        <div class="search-overlay__logo"><BaseLogo @click="emit('close')" /></div>
        <div class="search-overlay__bar"><SearchBar v-model="query" @search="goToResults" /></div>
        <button type="button" class="search-overlay__close" aria-label="Kapat" @click="emit('close')"><BaseIcon name="close" :size="20" /></button>
      </div>
      <div class="search-overlay__results">
        <ul v-if="data?.suggestions.length" class="search-overlay__suggestions">
          <li v-for="item in data.suggestions" :key="item.href"><BaseLink :to="item.href" @click="emit('close')">{{ item.label }}</BaseLink></li>
        </ul>
        <ErrorState v-if="error" @retry="refresh()" />
        <BaseSpinner v-else-if="!data" />
        <p v-else-if="!data.products.length" class="search-overlay__empty">"{{ debounced }}" ile ilgili ürün bulunamadı.</p>
        <template v-else>
          <div class="search-overlay__title">
            <h2>{{ heading }}</h2>
            <button v-if="debounced.trim()" type="button" @click="goToResults(debounced.trim())">Tüm sonuçları gör</button>
          </div>
          <div class="search-overlay__grid" :aria-busy="status === 'pending'"><ProductCard v-for="product in data.products" :key="product.id" :product="product" variant="search" /></div>
        </template>
      </div>
    </div>
    <div class="search-overlay__backdrop" @click="emit('close')" />
  </div>
</template>

<style scoped>
.search-overlay {
  position: fixed;
  inset: 0;
  z-index: var(--z-overlay);
}

.search-overlay__panel {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  height: 65%;
  background-color: #fff;
}

.search-overlay__backdrop {
  position: absolute;
  top: 65%;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(3px);
}

.search-overlay__head {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
}

.search-overlay__bar {
  width: 50%;
  margin-right: 8px;
}

.search-overlay__close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background-color: #f5f5f5;
}

.search-overlay__results {
  flex: 1;
  margin-top: 16px;
  padding: 0 16px 16px;
  overflow-y: auto;
}

.search-overlay__grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 16px;
}

.search-overlay__empty {
  padding: 32px 0;
  font-size: 14px;
  text-align: center;
  color: #555;
}

@media (max-width: 1023px) {
  .search-overlay__bar {
    width: 66%;
  }

  .search-overlay__grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  .search-overlay__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 639px) {
  .search-overlay__head {
    padding-top: 16px;
  }

  .search-overlay__logo {
    display: none;
  }

  .search-overlay__bar {
    width: 100%;
  }

  .search-overlay__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.search-overlay {
  outline: none;
}

.search-overlay__title {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
  font-size: 14px;
}

.search-overlay__title h2 {
  font-weight: 600;
}

.search-overlay__title button {
  text-decoration: underline;
}

.search-overlay__suggestions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.search-overlay__suggestions a {
  display: block;
  padding: 6px 12px;
  font-size: 13px;
  background-color: #f5f5f5;
}

@media (max-width: 650px) {
  .search-overlay__panel {
    height: 85%;
  }

  .search-overlay__backdrop {
    top: 85%;
  }
}
</style>
