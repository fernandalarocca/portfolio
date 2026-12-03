<script setup lang="ts">
import { Building2, CheckCircle2, Code2, Layers, Sparkles } from '@lucide/vue'

const { t } = useI18n()
const { profileData, localizeText, localizeList } = usePortfolioData()

const iconMap: Record<string, Component> = {
  Code2,
  Sparkles,
  Layers
}
</script>

<template>
  <section id="sobre" aria-labelledby="about-heading" class="py-20 sm:py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionTitle
        heading-id="about-heading"
        :eyebrow="t('about.eyebrow')"
        :title="t('about.title')"
        :subtitle="t('about.subtitle')"
      />

      <!-- Bento Grid -->
      <div class="grid gap-5 lg:grid-cols-12">
        <!-- Main First-Person Narrative Card -->
        <article class="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
          <div class="space-y-4 text-base leading-relaxed text-(--text-secondary)">
            <p
              v-for="(paragraph, index) in localizeList(profileData.about.paragraphs)"
              :key="index"
            >
              {{ paragraph }}
            </p>
          </div>
        </article>

        <!-- Current Role & Soft Skills Column -->
        <div class="flex flex-col gap-5 lg:col-span-5">
          <div class="glass-surface rounded-2xl p-6">
            <div
              class="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-(--accent-cyan) font-mono"
            >
              <Building2 class="h-4 w-4" aria-hidden="true" />
              <span>{{ t('about.currentRoleLabel') }}</span>
            </div>
            <p class="mt-2.5 text-lg font-semibold text-(--text-primary)">
              {{ localizeText(profileData.currentPosition) }}
            </p>
            <p class="mt-1 text-sm text-(--text-secondary)">
              Secretaria de Inovação e Inteligência Artificial do Estado do Paraná
            </p>
          </div>

          <div class="surface-card flex-1 rounded-2xl p-6">
            <h3
              class="text-sm font-semibold uppercase tracking-wider text-(--text-muted) font-mono"
            >
              {{ t('about.softSkillsTitle') }}
            </h3>
            <ul class="mt-4 flex flex-wrap gap-2">
              <li
                v-for="skill in localizeList(profileData.about.softSkills)"
                :key="skill"
                class="inline-flex items-center gap-1.5 rounded-lg border border-(--border-subtle) bg-(--bg-canvas) px-3 py-1.5 text-xs font-medium text-(--text-primary)"
              >
                <CheckCircle2 class="h-3.5 w-3.5 text-brand-cyan" aria-hidden="true" />
                <span>{{ skill }}</span>
              </li>
            </ul>
          </div>

          <!-- Strategic Pillars Bento Row -->
        <div
          v-for="pillar in profileData.about.pillars"
          :key="pillar.id"
          class="surface-card rounded-2xl p-6 transition-colors duration-200 hover:border-(--border-strong) lg:col-span-4"
        >
          <div
            class="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue dark:bg-brand-cyan/10 dark:text-brand-cyan"
          >
            <component :is="iconMap[pillar.icon] || Code2" class="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 class="text-base font-semibold text-(--text-primary)">
            {{ localizeText(pillar.title) }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-(--text-secondary)">
            {{ localizeText(pillar.description) }}
          </p>
        </div>
        </div>
      </div>
    </div>
  </section>
</template>
