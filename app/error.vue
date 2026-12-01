<script setup lang="ts">
import { ArrowLeft } from '@lucide/vue'

defineProps<{
  error: {
    statusCode?: number
    statusMessage?: string
  }
}>()

const { t } = useI18n()
const localePath = useLocalePath()

const handleReturn = () => {
  clearError({ redirect: localePath('/') })
}
</script>

<template>
  <div
    class="flex min-h-screen flex-col items-center justify-center bg-(--bg-canvas) px-4 text-center text-(--text-primary)"
  >
    <p class="font-mono text-sm font-semibold text-brand-cyan">
      {{ error?.statusCode || 404 }}
    </p>
    <h1 class="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
      {{ t('notFound.title') }}
    </h1>
    <p class="mt-3 max-w-md text-sm text-(--text-secondary)">
      {{ t('notFound.description') }}
    </p>
    <button
      type="button"
      class="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue/90"
      @click="handleReturn"
    >
      <ArrowLeft class="h-4 w-4" aria-hidden="true" />
      <span>{{ t('notFound.cta') }}</span>
    </button>
  </div>
</template>
