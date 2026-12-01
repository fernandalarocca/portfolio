<script setup lang="ts">
import { Calendar, GraduationCap } from '@lucide/vue'
import type { EducationItem } from '~/types/portfolio'

interface Props {
  item: EducationItem
}

defineProps<Props>()
const { t } = useI18n()
const { localizeText, localizeList } = usePortfolioData()
</script>

<template>
  <article
    class="surface-card flex flex-col justify-between rounded-2xl p-6 transition-colors duration-200 hover:border-(--border-strong)"
  >
    <div>
      <div class="flex flex-wrap items-start justify-between gap-3">
        <span
          class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-violet/12 text-brand-violet dark:bg-brand-violet/20 dark:text-violet-300"
        >
          <GraduationCap class="h-5 w-5" aria-hidden="true" />
        </span>

        <span
          class="rounded-full px-3 py-1 font-mono text-xs font-medium"
          :class="
            item.status === 'completed'
              ? 'bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
              : 'bg-brand-cyan/15 text-(--accent-blue) dark:text-(--accent-cyan)'
          "
        >
          {{ t(`education.status.${item.status}`) }}
        </span>
      </div>

      <h3 class="mt-4 text-lg font-bold text-(--text-primary)">
        {{ localizeText(item.degree) }}
      </h3>

      <p class="mt-1 text-sm font-medium text-(--accent-blue) dark:text-(--accent-cyan)">
        {{ item.institution }}
      </p>

      <p
        v-if="item.period"
        class="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-(--text-muted)"
      >
        <Calendar class="h-3.5 w-3.5" aria-hidden="true" />
        <span>{{ localizeText(item.period) }}</span>
      </p>

      <p v-if="item.description" class="mt-3 text-sm leading-relaxed text-(--text-secondary)">
        {{ localizeText(item.description) }}
      </p>

      <ul
        v-if="item.activities && localizeList(item.activities).length > 0"
        class="mt-4 space-y-1.5 border-t border-(--border-subtle) pt-4 text-xs text-(--text-secondary)"
      >
        <li
          v-for="(activity, idx) in localizeList(item.activities)"
          :key="idx"
          class="flex items-start gap-2"
        >
          <span
            class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-violet"
            aria-hidden="true"
          />
          <span>{{ activity }}</span>
        </li>
      </ul>
    </div>
  </article>
</template>
