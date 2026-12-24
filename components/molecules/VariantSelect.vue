<script setup lang="ts">
/** MOLEKÜL: ürün seçeneği ("Miktar", "Ağırlık", "Beden"). Atom: BaseSelect. */
import type { ProductVariant } from '~/types'

const model = defineModel<string>({ required: true })
const props = defineProps<{ label: string; variants: ProductVariant[] }>()

const id = useId()
const options = computed(() => props.variants.map((v) => ({ value: v.id, label: `${v.label} - ${v.stock > 0 ? 'Stokta' : 'Stokta yok'}` })))
</script>

<template>
  <div>
    <label class="variant-select__label" :for="id">{{ label }}</label>
    <BaseSelect :id="id" v-model="model" :options="options" />
  </div>
</template>

<style scoped>
.variant-select__label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  line-height: 21px;
  color: #6b6b6b;
}
</style>
