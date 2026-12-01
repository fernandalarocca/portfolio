<script setup lang="ts">
import { ArrowUpRight, Briefcase, FolderKanban, Info, X } from '@lucide/vue'
import { resolveSkillAssociations } from '~/utils/projectFilters'

const { t } = useI18n()
const { skillCategoriesData, experiencesData, projectsData, localizeText } = usePortfolioData()
const localePath = useLocalePath()

const selectedSkill = ref<string | null>(null)

const handleSelectSkill = (skillName: string) => {
  selectedSkill.value = selectedSkill.value === skillName ? null : skillName
}

const activeAssociations = computed(() => {
  if (!selectedSkill.value) return null
  return resolveSkillAssociations(selectedSkill.value, experiencesData, projectsData)
})
</script>

<template>
  <section
    id="tecnologias"
    aria-labelledby="skills-heading"
    class="border-t border-(--border-subtle) py-20 sm:py-24"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionTitle
        heading-id="skills-heading"
        :eyebrow="t('skills.eyebrow')"
        :title="t('skills.title')"
        :subtitle="t('skills.subtitle')"
      />

      <!-- Interactive Association Panel -->
      <div
        aria-live="polite"
        class="glass-surface mb-8 rounded-2xl p-5 transition-all duration-200"
      >
        <div
          v-if="!activeAssociations"
          class="flex items-center gap-2.5 text-sm text-(--text-secondary)"
        >
          <Info class="h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
          <span>{{ t('skills.selectedHint') }}</span>
        </div>

        <div v-else data-testid="skill-associations-panel" class="space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span
                class="rounded-md bg-brand-blue/15 px-2.5 py-1 font-mono text-xs font-semibold text-(--accent-blue) dark:bg-brand-cyan/15 dark:text-(--accent-cyan)"
              >
                {{ activeAssociations.skillName }}
              </span>
            </div>
            <button
              type="button"
              class="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium text-(--text-muted) transition-colors hover:text-(--text-primary)"
              @click="selectedSkill = null"
            >
              <X class="h-3.5 w-3.5" aria-hidden="true" />
              <span>{{ t('skills.clearSelection') }}</span>
            </button>
          </div>

          <div
            v-if="
              activeAssociations.experiences.length === 0 &&
              activeAssociations.projects.length === 0
            "
            class="text-sm text-(--text-secondary)"
          >
            {{ t('skills.noAssociations') }}
          </div>

          <div v-else class="grid gap-4 md:grid-cols-2">
            <div v-if="activeAssociations.experiences.length > 0" class="space-y-2">
              <h3
                class="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-(--text-muted)"
              >
                <Briefcase class="h-3.5 w-3.5 text-brand-cyan" aria-hidden="true" />
                <span>{{ t('skills.usedInExperiences') }}</span>
              </h3>
              <ul class="flex flex-wrap gap-2">
                <li v-for="exp in activeAssociations.experiences" :key="exp.id">
                  <a
                    :href="`#exp-${exp.id}`"
                    class="inline-flex items-center gap-1 rounded-lg border border-(--border-subtle) bg-(--bg-surface) px-3 py-1.5 text-xs font-medium text-(--text-primary) transition-colors hover:border-brand-cyan"
                  >
                    <span>{{ localizeText(exp.role) }}</span>
                    <span v-if="exp.organizationShort" class="text-(--text-muted)">
                      ({{ exp.organizationShort }})
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            <div v-if="activeAssociations.projects.length > 0" class="space-y-2">
              <h3
                class="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-(--text-muted)"
              >
                <FolderKanban class="h-3.5 w-3.5 text-brand-cyan" aria-hidden="true" />
                <span>{{ t('skills.usedInProjects') }}</span>
              </h3>
              <ul class="flex flex-wrap gap-2">
                <li v-for="project in activeAssociations.projects" :key="project.slug">
                  <NuxtLink
                    :to="localePath(`/projetos/${project.slug}`)"
                    class="inline-flex items-center gap-1 rounded-lg border border-brand-blue/30 bg-brand-blue/10 px-3 py-1.5 text-xs font-medium text-(--accent-blue) transition-colors hover:bg-brand-blue/20 dark:border-brand-cyan/30 dark:bg-brand-cyan/10 dark:text-(--accent-cyan)"
                  >
                    <span>{{ localizeText(project.title) }}</span>
                    <ArrowUpRight class="h-3.5 w-3.5" aria-hidden="true" />
                  </NuxtLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- 6 Categories Bento Grid -->
      <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <SkillCard
          v-for="category in skillCategoriesData"
          :key="category.id"
          :category="category"
          :selected-skill="selectedSkill"
          @select-skill="handleSelectSkill"
        />
      </div>
    </div>
  </section>
</template>
