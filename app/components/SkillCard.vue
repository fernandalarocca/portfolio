<script setup lang="ts">
import { Blocks, Database, Layout, Server, Terminal, Wrench, BrainCircuit } from '@lucide/vue'
import type { SkillCategory } from '~/types/portfolio'
import { countSkillUsage } from '~/utils/projectFilters'

interface Props {
  category: SkillCategory
  selectedSkill: string | null
}

defineProps<Props>()

const emit = defineEmits<{
  selectSkill: [skillName: string]
}>()

const { localizeText, experiencesData, projectsData } = usePortfolioData()

const iconMap: Record<string, Component> = {
  Terminal,
  Layout,
  Server,
  Database,
  Blocks,
  Wrench,
  BrainCircuit
}

const getUsageCount = (skillName: string) =>
  countSkillUsage(skillName, experiencesData, projectsData)
</script>

<template>
  <article
    class="surface-card flex flex-col justify-between rounded-2xl p-6 transition-colors duration-200 hover:border-(--border-strong)"
  >
    <div>
      <div class="flex items-center gap-3">
        <span
          class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue dark:bg-brand-cyan/10 dark:text-brand-cyan"
        >
          <component :is="iconMap[category.icon] || Terminal" class="h-5 w-5" aria-hidden="true" />
        </span>
        <h3 class="text-base font-semibold text-(--text-primary)">
          {{ localizeText(category.title) }}
        </h3>
      </div>

      <div
        class="mt-5 flex flex-wrap gap-2"
        role="group"
        :aria-label="localizeText(category.title)"
      >
        <button
          v-for="skill in category.skills"
          :key="skill.id"
          type="button"
          :data-testid="`skill-chip-${skill.id}`"
          :aria-pressed="selectedSkill === skill.name"
          class="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-all duration-150"
          :class="
            selectedSkill === skill.name
              ? 'border-brand-cyan bg-brand-cyan/15 text-(--accent-blue) dark:text-(--accent-cyan) shadow-sm'
              : 'border-(--border-subtle) bg-(--bg-canvas) text-(--text-primary) hover:border-(--border-strong)'
          "
          @click="emit('selectSkill', skill.name)"
        >
          <span>{{ skill.name }}</span>
          <span
            v-if="getUsageCount(skill.name) > 0"
            class="rounded bg-brand-blue/10 px-1.5 py-0.5 text-[10px] font-semibold text-(--accent-blue) dark:bg-brand-cyan/15 dark:text-(--accent-cyan)"
          >
            {{ getUsageCount(skill.name) }}
          </span>
        </button>
      </div>
    </div>
  </article>
</template>
