<script setup lang="ts">
/** MOLEKÜL: ödeme adım göstergesi. Atomlar: BaseLink, BaseIcon. Tamamlanan adımlara geri dönülebilir. */
defineProps<{ steps: { label: string; href: string }[]; current: number }>()
</script>

<template>
  <ol class="steps">
    <li v-for="(step, i) in steps" :key="step.href" :class="{ 'is-done': i < current, 'is-current': i === current }" :aria-current="i === current ? 'step' : undefined">
      <span class="steps__number"><BaseIcon v-if="i < current" name="check" :size="16" /><template v-else>{{ i + 1 }}</template></span>
      <BaseLink v-if="i < current" :to="step.href">{{ step.label }}</BaseLink>
      <span v-else>{{ step.label }}</span>
    </li>
  </ol>
</template>

<style scoped>
.steps {
  display: flex;
  justify-content: center;
  gap: 32px;
}

.steps li {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #6b6b6b;
}

.steps__number {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  font-weight: 600;
  border: 1px solid #c9c9c9;
  border-radius: 50%;
}

.steps .is-current {
  font-weight: 600;
  color: #000;
}

.steps .is-current .steps__number,
.steps .is-done .steps__number {
  color: #fff;
  background-color: #000;
  border-color: #000;
}

@media (max-width: 650px) {
  .steps {
    gap: 12px;
  }
}
</style>
