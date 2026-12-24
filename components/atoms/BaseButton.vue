<script setup lang="ts">
/**
 * ATOM: sitedeki tüm butonların tek kaynağı. Renk `variant`, ölçü `size` ile seçilir.
 * `to` verilirse aynı görünümde bağlantı üretir.
 */
import type { ButtonSize, ButtonVariant } from '~/types'

withDefaults(
  defineProps<{
    to?: string
    variant?: ButtonVariant
    size?: ButtonSize
    block?: boolean
    disabled?: boolean
    loading?: boolean
    type?: 'button' | 'submit'
  }>(),
  { to: undefined, variant: 'light', size: 'md', type: 'button' },
)
</script>

<template>
  <NuxtLink v-if="to" :to="to" :class="['base-button', `base-button--${variant}`, `base-button--${size}`, { 'base-button--block': block }]">
    <slot />
  </NuxtLink>
  <button
    v-else
    :type="type"
    :class="['base-button', `base-button--${variant}`, `base-button--${size}`, { 'base-button--block': block }]"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
  >
    <template v-if="loading">Lütfen bekleyin…</template>
    <slot v-else />
  </button>
</template>

<style scoped>
.base-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  transition: all 0.3s;
  white-space: nowrap;
}

/* ---- Ölçüler ---- */
.base-button--hero {
  min-width: 195px;
  padding: 11px;
  font-size: 15px;
  font-weight: 700;
  line-height: 22.5px;
  border-radius: 1px;
}

.base-button--md {
  min-width: 195px;
  padding: 11px;
  font-size: 14px;
  font-weight: 600;
  line-height: 21px;
}

.base-button--sm {
  padding: 8px 12px;
  font-size: 12px;
  font-weight: 700;
  line-height: 18px;
}

.base-button--lg {
  height: 56px;
  padding: 0 16px;
  font-size: 16px;
  font-weight: 700;
  border-radius: 1px;
  text-transform: none;
}

.base-button--overlay {
  height: 40px;
  font-size: 14px;
  font-weight: 700;
}

.base-button--block {
  display: flex;
  width: 100%;
}

/* ---- Renkler ---- */
.base-button--light {
  color: #000;
  background-color: #fff;
}
.base-button--light:hover {
  color: #fff;
  background-color: #000;
}

.base-button--dark {
  color: #fff;
  background-color: var(--color-dark);
}
.base-button--dark:hover {
  background-color: var(--color-dark-hover);
}

.base-button--black {
  color: #fff;
  background-color: #000;
}
.base-button--black:hover {
  background-color: var(--color-hover);
}

.base-button--muted {
  color: #000;
  background-color: var(--color-disabled-bg);
  border: 1px solid #000;
  cursor: not-allowed;
}

.base-button--soft {
  color: #383838;
  background-color: #ececec;
  cursor: not-allowed;
}

.base-button--outline {
  color: #4f46e5;
  background-color: #fff;
  border: 1px solid #4f46e5;
}

/* Ana slider butonu orijinalde genişliğe göre yazı boyutu değiştirir:
   ≤699px 13px (mobil slider), 700–750px 15px, 751–1024px 12px, 1025px+ 15px */
@media (min-width: 751px) and (max-width: 1024px) {
  .base-button--hero {
    font-size: 12px;
    line-height: 18px;
  }
}

@media (max-width: 699px) {
  .base-button--hero {
    padding: 12px;
    font-size: 13px;
    line-height: 19.5px;
  }
}

@media (max-width: 650px) {
  .base-button--hero {
    min-width: 0;
  }
}

.base-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
