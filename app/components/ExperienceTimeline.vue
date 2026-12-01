<script setup lang="ts">
import { ArrowUpRight, Briefcase, Building2, Calendar, ChevronDown, ChevronUp } from '@lucide/vue'
import type { ExperienceItem } from '~/types/portfolio'

interface Props {
  experiences: ExperienceItem[]
}

const props = defineProps<Props>()
const { t } = useI18n()
const { localizeText, localizeList, getProjectBySlug } = usePortfolioData()
const localePath = useLocalePath()

const expandedId = ref<string>(props.experiences[0]?.id ?? '')

const toggleExpand = (id: string) => {
  expandedId.value = expandedId.value === id ? '' : id
}
</script>

<template>
  <div
    class="relative space-y-6 before:absolute before:left-4 before:top-2 before:bottom-2 before:w-px before:bg-(--border-subtle) sm:before:left-6"
  >
    <article
      v-for="(item, index) in experiences"
      :id="`exp-${item.id}`"
      :key="item.id"
      class="relative pl-12 sm:pl-16"
    >
      <!-- Timeline Marker -->
      <span
        class="absolute left-2 top-6 flex h-5 w-5 items-center justify-center rounded-full border-2 sm:left-4"
        :class="
          item.isCurrent
            ? 'border-brand-cyan bg-brand-navy shadow-sm'
            : 'border-(--border-strong) bg-(--bg-surface)'
        "
        aria-hidden="true"
      >
        <span
          class="h-2 w-2 rounded-full"
          :class="item.isCurrent ? 'bg-brand-cyan' : 'bg-brand-blue'"
        />
      </span>

      <div
        class="surface-card rounded-2xl p-5 transition-colors duration-200 hover:border-(--border-strong) sm:p-6"
      >
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="font-mono text-xs text-(--text-muted)">
                0{{ experiences.length - index }}
              </span>
              <h3 class="text-lg font-bold text-(--text-primary) sm:text-xl">
                {{ localizeText(item.role) }}
              </h3>
              <span
                v-if="item.isCurrent"
                class="rounded-full bg-brand-cyan/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-(--accent-cyan)"
              >
                {{ t('experience.currentBadge') }}
              </span>
            </div>

            <div
              class="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-(--text-secondary)"
            >
              <span v-if="item.company" class="inline-flex items-center gap-1.5 font-medium">
                <Building2 class="h-4 w-4 text-(--accent-blue)" aria-hidden="true" />
                {{ localizeText(item.company) }}
              </span>
              <span
                v-if="item.period"
                class="inline-flex items-center gap-1.5 font-mono text-xs text-(--text-muted)"
              >
                <Calendar class="h-3.5 w-3.5" aria-hidden="true" />
                {{ localizeText(item.period) }}
              </span>
            </div>
          </div>

          <button
            type="button"
            :aria-expanded="expandedId === item.id"
            :aria-controls="`exp-details-${item.id}`"
            :aria-label="`${t('experience.responsibilitiesLabel')} — ${localizeText(item.role)}`"
            class="inline-flex items-center gap-1.5 rounded-lg border border-(--border-subtle) bg-(--bg-canvas) px-3 py-1.5 font-mono text-xs font-medium text-(--text-secondary) transition-colors hover:border-(--border-strong) hover:text-(--text-primary)"
            @click="toggleExpand(item.id)"
          >
            <Briefcase class="h-3.5 w-3.5" aria-hidden="true" />
            <ChevronUp v-if="expandedId === item.id" class="h-3.5 w-3.5" aria-hidden="true" />
            <ChevronDown v-else class="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <p class="mt-3 text-sm leading-relaxed text-(--text-secondary) sm:text-base">
          {{ localizeText(item.summary) }}
        </p>

        <div
          v-show="expandedId === item.id"
          :id="`exp-details-${item.id}`"
          class="mt-5 space-y-4 border-t border-(--border-subtle) pt-4"
        >
          <div>
            <h4
              class="font-mono text-xs font-semibold uppercase tracking-wider text-(--text-muted)"
            >
              {{ t('experience.responsibilitiesLabel') }}
            </h4>
            <ul class="mt-2.5 space-y-1.5 text-sm text-(--text-secondary)">
              <li
                v-for="(resp, respIdx) in localizeList(item.responsibilities)"
                :key="respIdx"
                class="flex items-start gap-2"
              >
                <span
                  class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-cyan"
                  aria-hidden="true"
                />
                <span>{{ resp }}</span>
              </li>
            </ul>
          </div>

          <div v-if="item.technologies.length > 0">
            <h4
              class="font-mono text-xs font-semibold uppercase tracking-wider text-(--text-muted)"
            >
              {{ t('experience.technologiesLabel') }}
            </h4>
            <div class="mt-2 flex flex-wrap gap-2">
              <span
                v-for="tech in item.technologies"
                :key="tech"
                class="rounded-md border border-(--border-subtle) bg-(--bg-canvas) px-2.5 py-1 font-mono text-xs text-(--text-primary)"
              >
                {{ tech }}
              </span>
            </div>
          </div>

          <div v-if="item.projectSlugs && item.projectSlugs.length > 0">
            <h4
              class="font-mono text-xs font-semibold uppercase tracking-wider text-(--text-muted)"
            >
              {{ t('experience.relatedProjectsLabel') }}
            </h4>
            <div class="mt-2 flex flex-wrap gap-2">
              <NuxtLink
                v-for="slug in item.projectSlugs"
                :key="slug"
                :to="localePath(`/projetos/${slug}`)"
                class="inline-flex items-center gap-1 rounded-lg border border-brand-blue/30 bg-brand-blue/10 px-3 py-1 text-xs font-semibold text-(--accent-blue) transition-colors hover:bg-brand-blue/20 dark:border-brand-cyan/30 dark:bg-brand-cyan/10 dark:text-(--accent-cyan)"
              >
                <span>{{ localizeText(getProjectBySlug(slug)?.title) }}</span>
                <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </article>
  </div>
</template>
