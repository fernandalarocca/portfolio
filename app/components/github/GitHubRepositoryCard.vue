<script setup lang="ts">
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  GitFork,
  Pin,
  Star
} from '@lucide/vue'

import type {
  GitHubRepository
} from '../../../shared/types/github'

import {
  githubRepositoryDescriptions
} from '~/data/githubRepositories'

import { getGitHubLanguageColor } from '~/data/githubLanguages'

interface Props {
  repository: GitHubRepository
  owner: string
  pinned?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  pinned: false
})

const { t, locale } = useI18n()
const { localizeText } = usePortfolioData()

const languageColor = computed(() =>
  getGitHubLanguageColor(props.repository.language)
)

const localizedDescription = computed(() => {
  const description =
    githubRepositoryDescriptions[
      props.repository.name.toLowerCase()
    ]

  return description
    ? localizeText(description)
    : null
})

const description = computed(
  () =>
    localizedDescription.value ||
    props.repository.description ||
    t('github.repositoryNoDescription')
)

const formattedDate = computed(() => {
  const date = new Date(props.repository.updatedAt)

  if (Number.isNaN(date.getTime())) {
    return null
  }

  return new Intl.DateTimeFormat(locale.value, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  }).format(date)
})

const repositoryUrl = computed<string | null>(() => {
  try {
    const url = new URL(props.repository.url)

    const expectedPath =
      `/${props.owner}/${props.repository.name}`

    if (
      url.protocol !== 'https:' ||
      url.host !== 'github.com' ||
      url.username ||
      url.password ||
      url.pathname.toLowerCase() !== expectedPath.toLowerCase()
    ) {
      return null
    }

    return `${url.origin}${url.pathname}`
  } catch {
    return null
  }
})

function formatNumber(value: number): string {
  return new Intl.NumberFormat(locale.value).format(value)
}
</script>

<template>
  <article
    :data-testid="`github-repository-${repository.name}`"
    class="surface-card group flex h-full min-w-0 flex-col rounded-2xl p-5 transition-all duration-200 hover:border-(--border-strong) motion-safe:hover:-translate-y-0.5 sm:p-6"
  >
    <!-- Repository name -->
    <div class="flex items-start justify-between gap-3">
      <div class="flex min-w-0 items-start gap-2.5">
        <BookOpen
          class="mt-0.5 h-5 w-5 shrink-0 text-(--accent-blue)"
          aria-hidden="true"
        />

        <h4
          class="min-w-0 wrap-break-word font-mono text-sm font-semibold text-(--accent-blue)"
        >
          {{ repository.name }}
        </h4>
      </div>

      <span
        v-if="pinned"
        class="inline-flex shrink-0 items-center text-(--text-muted)"
        :title="t('github.pinnedRepository')"
      >
        <Pin
          class="h-4 w-4"
          aria-hidden="true"
        />

        <span class="sr-only">
          {{ t('github.pinnedRepository') }}
        </span>
      </span>
    </div>

    <!-- Repository description -->
    <p
      class="mt-4 flex-1 text-sm leading-relaxed text-(--text-secondary)"
    >
      {{ description }}
    </p>

    <p
      v-if="!localizedDescription && repository.description"
      class="mt-2 text-xs text-(--text-muted)"
    >
      {{ t('github.originalDescription') }}
    </p>

    <!-- Repository metadata -->
    <div
      class="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2"
    >
      <div
        v-if="repository.language"
        class="flex items-center gap-1.5"
      >
        <span
          class="h-2.5 w-2.5 rounded-full"
          :style="{ backgroundColor: languageColor }"
          aria-hidden="true"
        />

        <span class="text-xs text-(--text-secondary)">
          {{ repository.language }}
        </span>
      </div>

      <span
        class="flex items-center gap-1.5 text-xs text-(--text-muted)"
        :title="t('github.repositoryStars')"
      >
        <Star
          class="h-3.5 w-3.5"
          aria-hidden="true"
        />

        <span class="sr-only">
          {{ t('github.repositoryStars') }}:
        </span>

        {{ formatNumber(repository.stars) }}
      </span>

      <span
        class="flex items-center gap-1.5 text-xs text-(--text-muted)"
        :title="t('github.repositoryForks')"
      >
        <GitFork
          class="h-3.5 w-3.5"
          aria-hidden="true"
        />

        <span class="sr-only">
          {{ t('github.repositoryForks') }}:
        </span>

        {{ formatNumber(repository.forks) }}
      </span>
    </div>

    <!-- Repository update -->
    <div
      v-if="formattedDate"
      class="mt-4 flex items-center gap-1.5 text-xs text-(--text-muted)"
    >
      <CalendarDays
        class="h-3.5 w-3.5 shrink-0"
        aria-hidden="true"
      />

      <span>{{ t('github.repositoryUpdated') }}</span>

      <time :datetime="repository.updatedAt">
        {{ formattedDate }}
      </time>
    </div>

    <!-- Repository link -->
    <div
      v-if="repositoryUrl"
      class="mt-5 border-t border-(--border-subtle) pt-4"
    >
      <a
        :href="repositoryUrl"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="
          t('github.viewRepositoryAria', {
            name: repository.name
          })
        "
        class="inline-flex items-center gap-2 text-sm font-semibold text-(--accent-blue) transition-colors hover:text-(--accent-violet)"
      >
        {{ t('github.viewRepository') }}

        <ArrowUpRight
          class="h-4 w-4"
          aria-hidden="true"
        />
      </a>
    </div>
  </article>
</template>
