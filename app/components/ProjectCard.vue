<script setup lang="ts">
import { ArrowRight, ExternalLink } from '@lucide/vue'
import type { ProjectItem } from '~/types/portfolio'
import { isSafeUrl } from '~/utils/sanitize'

interface Props {
  project: ProjectItem
}

const props = defineProps<Props>()
const { t } = useI18n()
const { localizeText } = usePortfolioData()
const localePath = useLocalePath()

const hasDemo = computed(() => isSafeUrl(props.project.demoUrl))
const hasRepo = computed(() => isSafeUrl(props.project.repoUrl))
</script>

<template>
  <article
    :data-testid="`project-card-${project.slug}`"
    class="surface-card group flex flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-0.5 hover:border-(--border-strong)"
  >
    <!-- Cover Image -->
    <NuxtLink
      :to="localePath(`/projetos/${project.slug}`)"
      class="relative block aspect-[16/9] overflow-hidden border-b border-(--border-subtle) bg-brand-navy"
    >
      <img
        :src="project.coverImage.src"
        :alt="localizeText(project.coverImage.alt)"
        loading="lazy"
        width="960"
        height="560"
        class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
    </NuxtLink>

    <!-- Content -->
    <div class="flex flex-1 flex-col justify-between p-6">
      <div>
        <span
          class="mb-3 inline-flex rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3 py-1 font-mono text-[11px] font-medium text-(--accent-blue) dark:text-(--accent-cyan)"
        >
          {{ localizeText(project.categoryLabel) }}
        </span>

        <h3 class="text-xl font-bold text-(--text-primary)">
          <NuxtLink
            :to="localePath(`/projetos/${project.slug}`)"
            class="transition-colors hover:text-brand-blue dark:hover:text-brand-cyan"
          >
            {{ localizeText(project.title) }}
          </NuxtLink>
        </h3>

        <p class="mt-2.5 text-sm leading-relaxed text-(--text-secondary)">
          {{ localizeText(project.shortDescription) }}
        </p>

        <!-- Tech Tags -->
        <ul class="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          <li
            v-for="tech in project.technologies"
            :key="tech"
            class="rounded-md border border-(--border-subtle) bg-(--bg-canvas) px-2.5 py-1 font-mono text-xs text-(--text-secondary)"
          >
            {{ tech }}
          </li>
        </ul>
      </div>

      <!-- Card Footer Actions -->
      <div
        class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-(--border-subtle) pt-4"
      >
        <NuxtLink
          :to="localePath(`/projetos/${project.slug}`)"
          :data-testid="`project-details-link-${project.slug}`"
          class="inline-flex items-center gap-1.5 text-sm font-semibold text-(--accent-blue) transition-colors hover:text-(--accent-violet) dark:text-(--accent-cyan) dark:hover:text-white"
        >
          <span>{{ t('projects.viewDetails') }}</span>
          <ArrowRight
            class="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </NuxtLink>

        <div class="flex items-center gap-2">
          <a
            v-if="hasDemo && project.demoUrl"
            :href="project.demoUrl"
            target="_blank"
            rel="noopener noreferrer"
            :data-testid="`project-demo-link-${project.slug}`"
            class="inline-flex items-center gap-1 rounded-lg border border-(--border-subtle) bg-(--bg-canvas) px-3 py-1.5 text-xs font-medium text-(--text-primary) transition-colors hover:border-brand-cyan hover:text-brand-cyan"
          >
            <span>{{ t('projects.visitSite') }}</span>
            <ExternalLink class="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <a
            v-if="hasRepo && project.repoUrl"
            :href="project.repoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1 rounded-lg border border-(--border-subtle) bg-(--bg-canvas) px-3 py-1.5 text-xs font-medium text-(--text-primary) transition-colors hover:border-brand-cyan hover:text-brand-cyan"
          >
            <BrandIcon name="github" class="h-3.5 w-3.5" />
            <span>{{ t('projects.viewRepo') }}</span>
          </a>
        </div>
      </div>
    </div>
  </article>
</template>
