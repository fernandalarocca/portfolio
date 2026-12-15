<script setup lang="ts">
import { Code } from '@lucide/vue'
import type { GitHubLanguage } from '../../../shared/types/github'
import { getGitHubLanguageColor } from '~/data/githubLanguages'

interface Props {
  languages: GitHubLanguage[]
}

const props = defineProps<Props>()

const { t, locale } = useI18n()

const total = computed(() =>
  props.languages.reduce(
    (sum, language) => sum + language.count,
    0
  )
)

const distribution = computed(() =>
  props.languages.map((language) => ({
    ...language,
    percentage:
      total.value > 0
        ? (language.count / total.value) * 100
        : 0,
    color: getGitHubLanguageColor(language.name)
  }))
)

function formatPercentage(value: number): string {
  return new Intl.NumberFormat(locale.value, {
    style: 'percent',
    maximumFractionDigits: 1
  }).format(value / 100)
}
</script>

<template>
  <article
    class="surface-card min-w-0 rounded-2xl p-5 sm:p-6"
    aria-labelledby="github-languages-heading"
    data-testid="github-languages"
  >
    <div class="flex items-center gap-3">
      <Code
        class="h-5 w-5 text-(--accent-blue)"
        aria-hidden="true"
      />

      <h3
        id="github-languages-heading"
        class="text-lg font-semibold text-(--text-primary)"
      >
        {{ t('github.languagesTitle') }}
      </h3>
    </div>

    <p class="mt-2 text-sm text-(--text-secondary)">
      {{ t('github.languagesDescription') }}
    </p>

    <template v-if="total > 0">
      <div
        class="mt-6 flex h-3 overflow-hidden rounded-full bg-(--bg-canvas)"
        aria-hidden="true"
      >
        <div
          v-for="language in distribution"
          :key="language.name"
          :style="{
            width: `${language.percentage}%`,
            backgroundColor: language.color
          }"
        />
      </div>

      <ul class="mt-6 space-y-4">
        <li
          v-for="language in distribution"
          :key="language.name"
          class="flex flex-wrap items-center justify-between gap-2"
        >
          <div class="flex min-w-0 items-center gap-2.5">
            <span
              class="h-3 w-3 shrink-0 rounded-full"
              :style="{ backgroundColor: language.color }"
              aria-hidden="true"
            />

            <span class="text-sm font-medium text-(--text-primary)">
              {{ language.name }}
            </span>
          </div>

          <div class="flex items-center gap-3">
            <span class="text-xs text-(--text-muted)">
              {{
                t('github.repositoryCount', {
                  count: language.count
                })
              }}
            </span>

            <span class="font-mono text-xs font-semibold text-(--text-primary)">
              {{ formatPercentage(language.percentage) }}
            </span>
          </div>
        </li>
      </ul>
    </template>

    <p
      v-else
      class="mt-6 text-sm text-(--text-muted)"
    >
      {{ t('github.languagesEmpty') }}
    </p>
  </article>
</template>
