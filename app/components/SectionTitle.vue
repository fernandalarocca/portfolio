<script setup lang="ts">
interface Props {
  eyebrow: string
  title: string
  subtitle?: string
  headingId?: string
}

defineProps<Props>()
</script>

<template>
  <div class="mb-10 max-w-3xl md:mb-12">
    <p
      class="mb-2 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-(--accent-cyan)"
    >
      <span class="h-1.5 w-1.5 rounded-full bg-(--accent-cyan)" aria-hidden="true" />
      <span>{{ eyebrow }}</span>
    </p>
    <h2
      :id="headingId"
      class="text-2xl font-bold tracking-tight text-(--text-primary) sm:text-3xl lg:text-4xl"
    >
      {{ title }}
    </h2>
    <p v-if="subtitle" class="mt-3 text-base leading-relaxed text-(--text-secondary) sm:text-lg">
      {{ subtitle }}
    </p>
  </div>
</template>
