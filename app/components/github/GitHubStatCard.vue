<script setup lang="ts">
interface Props {
  label: string
  value: number
}

defineProps<Props>()

const { locale } = useI18n()

function formatNumber(value: number): string {
  return new Intl.NumberFormat(locale.value).format(value)
}
</script>

<template>
  <div class="surface-card min-w-0 rounded-2xl p-4 sm:p-5">
    <div class="flex items-center gap-3">
      <span
        class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-blue/10 text-(--accent-blue)"
        aria-hidden="true"
      >
        <slot name="icon" />
      </span>

      <p class="text-sm font-medium text-(--text-secondary)">
        {{ label }}
      </p>
    </div>

    <p
      class="mt-4 font-mono text-3xl font-bold tracking-tight text-(--text-primary) sm:text-4xl"
      data-testid="github-stat-value"
    >
      {{ formatNumber(value) }}
    </p>
  </div>
</template>
