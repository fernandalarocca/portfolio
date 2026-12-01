<script setup lang="ts">
import { RotateCcw } from '@lucide/vue'
import type { ProjectCategoryId } from '~/types/portfolio'
import { extractProjectTechnologies, filterProjects } from '~/utils/projectFilters'

const { t } = useI18n()
const { projectsData, localizeText } = usePortfolioData()

const selectedCategory = ref<ProjectCategoryId | 'all'>('all')
const selectedTechnology = ref<string | 'all'>('all')

const categories = computed(() => {
  const map = new Map<ProjectCategoryId, string>()
  for (const project of projectsData) {
    if (!map.has(project.category)) {
      map.set(project.category, localizeText(project.categoryLabel))
    }
  }
  return Array.from(map.entries()).map(([id, label]) => ({ id, label }))
})

const technologies = computed(() => extractProjectTechnologies(projectsData))

const filteredProjects = computed(() =>
  filterProjects(projectsData, {
    category: selectedCategory.value,
    technology: selectedTechnology.value
  })
)

const hasActiveFilters = computed(
  () => selectedCategory.value !== 'all' || selectedTechnology.value !== 'all'
)

const resetFilters = () => {
  selectedCategory.value = 'all'
  selectedTechnology.value = 'all'
}
</script>

<template>
  <section
    id="projetos"
    aria-labelledby="projects-heading"
    class="border-t border-(--border-subtle) py-20 sm:py-24"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionTitle
        heading-id="projects-heading"
        :eyebrow="t('projects.eyebrow')"
        :title="t('projects.title')"
        :subtitle="t('projects.subtitle')"
      />

      <!-- Filter Controls -->
      <div class="surface-card mb-8 space-y-4 rounded-2xl p-4 sm:p-5">
        <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <!-- Category Filter -->
          <div class="space-y-2">
            <span
              class="block font-mono text-xs font-semibold uppercase tracking-wider text-(--text-muted)"
            >
              {{ t('projects.filterCategory') }}
            </span>
            <div
              class="flex flex-wrap gap-2"
              role="group"
              :aria-label="t('projects.filterCategory')"
            >
              <button
                type="button"
                data-testid="filter-category-all"
                :aria-pressed="selectedCategory === 'all'"
                class="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors"
                :class="
                  selectedCategory === 'all'
                    ? 'border-brand-blue bg-brand-blue text-white'
                    : 'border-(--border-subtle) bg-(--bg-canvas) text-(--text-secondary) hover:text-(--text-primary)'
                "
                @click="selectedCategory = 'all'"
              >
                {{ t('projects.allCategories') }}
              </button>
              <button
                v-for="cat in categories"
                :key="cat.id"
                type="button"
                :data-testid="`filter-category-${cat.id}`"
                :aria-pressed="selectedCategory === cat.id"
                class="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors"
                :class="
                  selectedCategory === cat.id
                    ? 'border-brand-blue bg-brand-blue text-white'
                    : 'border-(--border-subtle) bg-(--bg-canvas) text-(--text-secondary) hover:text-(--text-primary)'
                "
                @click="selectedCategory = cat.id"
              >
                {{ cat.label }}
              </button>
            </div>
          </div>

          <!-- Technology Filter -->
          <div class="space-y-2">
            <span
              class="block font-mono text-xs font-semibold uppercase tracking-wider text-(--text-muted)"
            >
              {{ t('projects.filterTechnology') }}
            </span>
            <div
              class="flex flex-wrap gap-2"
              role="group"
              :aria-label="t('projects.filterTechnology')"
            >
              <button
                type="button"
                data-testid="filter-tech-all"
                :aria-pressed="selectedTechnology === 'all'"
                class="rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors"
                :class="
                  selectedTechnology === 'all'
                    ? 'border-brand-cyan bg-brand-cyan/15 text-(--accent-blue) dark:text-(--accent-cyan)'
                    : 'border-(--border-subtle) bg-(--bg-canvas) text-(--text-secondary) hover:text-(--text-primary)'
                "
                @click="selectedTechnology = 'all'"
              >
                {{ t('projects.allTechnologies') }}
              </button>
              <button
                v-for="tech in technologies"
                :key="tech"
                type="button"
                :data-testid="`filter-tech-${tech}`"
                :aria-pressed="selectedTechnology === tech"
                class="rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors"
                :class="
                  selectedTechnology === tech
                    ? 'border-brand-cyan bg-brand-cyan/15 text-(--accent-blue) dark:text-(--accent-cyan)'
                    : 'border-(--border-subtle) bg-(--bg-canvas) text-(--text-secondary) hover:text-(--text-primary)'
                "
                @click="selectedTechnology = tech"
              >
                {{ tech }}
              </button>
            </div>
          </div>
        </div>

        <div
          v-if="hasActiveFilters"
          class="flex justify-end border-t border-(--border-subtle) pt-3"
        >
          <button
            type="button"
            data-testid="reset-project-filters"
            class="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-(--text-secondary) transition-colors hover:text-(--text-primary)"
            @click="resetFilters"
          >
            <RotateCcw class="h-3.5 w-3.5" aria-hidden="true" />
            <span>{{ t('projects.resetFilters') }}</span>
          </button>
        </div>
      </div>

      <!-- Projects Grid -->
      <div v-if="filteredProjects.length > 0" class="grid gap-6 md:grid-cols-2">
        <ProjectCard v-for="project in filteredProjects" :key="project.slug" :project="project" />
      </div>

      <!-- Empty Filter State -->
      <div
        v-else
        data-testid="projects-empty-state"
        class="surface-card rounded-2xl p-10 text-center"
      >
        <h3 class="text-lg font-semibold text-(--text-primary)">
          {{ t('projects.emptyTitle') }}
        </h3>
        <p class="mt-2 text-sm text-(--text-secondary)">
          {{ t('projects.emptyDescription') }}
        </p>
        <button
          type="button"
          class="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-brand-blue px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-blue/90"
          @click="resetFilters"
        >
          <RotateCcw class="h-3.5 w-3.5" aria-hidden="true" />
          <span>{{ t('projects.resetFilters') }}</span>
        </button>
      </div>
    </div>
  </section>
</template>
