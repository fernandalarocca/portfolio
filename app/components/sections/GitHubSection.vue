<script setup lang="ts">
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  GitFork,
  RefreshCw,
  Star
} from '@lucide/vue'

import { isSafeUrl } from '~/utils/sanitize'

import { selectGitHubRepositories } from '~/utils/githubRepositories'

const { t } = useI18n()
const { siteConfig } = usePortfolioData()

const {
  data: overview,
  status: overviewStatus,
  refresh: refreshOverview
} = useGitHub()

const {
  data: details,
  status: detailsStatus,
  refresh: refreshDetails
} = useGitHubDetails()

const profile = computed(() => overview.value?.profile)

const calendar = computed(
  () => details.value?.calendar ?? null
)


const repositorySelection = computed(() =>
  selectGitHubRepositories(
    overview.value?.repositories ?? [],
    details.value?.pinnedRepositoryNames ?? [],
    profile.value?.login ?? 'fernandalarocca'
  )
)

const featuredRepositories = computed(
  () => repositorySelection.value.repositories
)

const repositorySelectionIsPinned = computed(
  () => repositorySelection.value.source === 'pinned'
)

const allRepositoriesUrl = computed<string | null>(() => {
  if (!siteConfig.links.github) {
    return null
  }

  try {
    const url = new URL(siteConfig.links.github)

    if (
      url.protocol !== 'https:' ||
      url.host !== 'github.com' ||
      url.username ||
      url.password
    ) {
      return null
    }

    url.searchParams.set('tab', 'repositories')

    return url.href
  } catch {
    return null
  }
})

const hasGitHubLink = computed(
  () => isSafeUrl(siteConfig.links.github)
)

const avatarFailed = ref(false)

const avatarUrl = computed<string | null>(() => {
  const source = profile.value?.avatarUrl

  if (!source) {
    return null
  }

  try {
    const url = new URL(source)

    if (
      url.protocol === 'https:' &&
      url.hostname === 'avatars.githubusercontent.com'
    ) {
      return url.href
    }

    return null
  } catch {
    return null
  }
})

watch(avatarUrl, () => {
  avatarFailed.value = false
})
</script>

<template>
  <section
    id="github"
    aria-labelledby="github-heading"
    class="border-t border-(--border-subtle) py-20 sm:py-24"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionTitle
        heading-id="github-heading"
        :eyebrow="t('github.eyebrow')"
        :title="t('github.title')"
        :subtitle="t('github.subtitle')"
      />

      <!-- Profile Card -->
      <div
        class="surface-card mb-6 flex flex-col gap-5 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
        data-testid="github-profile"
      >
        <div class="flex min-w-0 items-center gap-4">
          <img
            v-if="avatarUrl && !avatarFailed"
            :src="avatarUrl"
            :alt="t('github.avatarAlt')"
            width="64"
            height="64"
            loading="lazy"
            referrerpolicy="no-referrer"
            class="h-16 w-16 shrink-0 rounded-2xl border border-(--border-subtle) object-cover"
            @error="avatarFailed = true"
          />

          <div
            v-else
            class="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-violet/10 text-(--accent-violet)"
          >
            <BrandIcon
              name="github"
              class="h-8 w-8"
            />
          </div>

          <div class="min-w-0">
            <h3 class="text-xl font-bold text-(--text-primary)">
              {{ profile?.name || siteConfig.authorName }}
            </h3>

            <p
              v-if="profile"
              class="mt-1 break-all font-mono text-sm text-(--text-muted)"
            >
              @{{ profile.login }}
            </p>

            <p class="mt-1 text-sm text-(--text-secondary)">
              {{ t('github.profileDescription') }}
            </p>
          </div>
        </div>

        <a
          v-if="hasGitHubLink && siteConfig.links.github"
          :href="siteConfig.links.github"
          target="_blank"
          rel="noopener noreferrer"
          data-testid="github-profile-link"
          class="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-blue px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        >
          <BrandIcon
            name="github"
            class="h-4 w-4"
          />

          {{ t('github.viewProfile') }}

          <ArrowUpRight
            class="h-4 w-4"
            aria-hidden="true"
          />
        </a>
      </div>

      <!-- Statistics -->
      <div
        v-if="overview || calendar"
        class="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <template v-if="overview">
          <GitHubStatCard
            :label="t('github.publicRepositories')"
            :value="overview.profile.publicRepos"
            data-testid="github-stat-repositories"
          >
            <template #icon>
              <BookOpen class="h-5 w-5" />
            </template>
          </GitHubStatCard>

          <GitHubStatCard
            :label="t('github.totalStars')"
            :value="overview.totalStars"
            data-testid="github-stat-stars"
          >
            <template #icon>
              <Star class="h-5 w-5" />
            </template>
          </GitHubStatCard>

          <GitHubStatCard
            :label="t('github.totalForks')"
            :value="overview.totalForks"
            data-testid="github-stat-forks"
          >
            <template #icon>
              <GitFork class="h-5 w-5" />
            </template>
          </GitHubStatCard>
        </template>

        <GitHubStatCard
          v-if="calendar"
          :label="t('github.totalContributions')"
          :value="calendar.totalContributions"
          data-testid="github-stat-contributions"
        >
          <template #icon>
            <Activity class="h-5 w-5" />
          </template>
        </GitHubStatCard>
      </div>

      <!-- REST API error -->
      <div
        v-if="!overview && overviewStatus === 'error'"
        class="surface-card mb-6 rounded-2xl p-5"
        data-testid="github-overview-error"
        role="status"
      >
        <p class="text-sm text-(--text-secondary)">
          {{ t('github.overviewError') }}
        </p>

        <button
          type="button"
          class="mt-4 inline-flex items-center gap-2 rounded-lg border border-(--border-subtle) px-4 py-2 text-sm font-medium text-(--accent-blue) transition-colors hover:border-(--border-strong)"
          @click="refreshOverview()"
        >
          <RefreshCw
            class="h-4 w-4"
            aria-hidden="true"
          />

          {{ t('github.retry') }}
        </button>
      </div>

      <!-- REST loading -->
      <div
        v-else-if="!overview"
        class="surface-card mb-6 rounded-2xl p-5"
        role="status"
      >
        <p class="text-sm text-(--text-secondary)">
          {{ t('github.loadingOverview') }}
        </p>
      </div>

      <!-- Languages -->
      <GitHubLanguages
        v-if="overview"
        :languages="overview.languages"
        class="mb-6"
      />

      <!-- Contribution calendar -->
      <GitHubContributionCalendar
        v-if="calendar"
        :calendar="calendar"
      />

      <!-- GraphQL API error -->
      <div
        v-else-if="detailsStatus === 'error'"
        class="surface-card rounded-2xl p-5"
        role="status"
        data-testid="github-details-error"
      >
        <p class="text-sm text-(--text-secondary)">
          {{ t('github.detailsError') }}
        </p>

        <button
          type="button"
          class="mt-4 inline-flex items-center gap-2 rounded-lg border border-(--border-subtle) px-4 py-2 text-sm font-medium text-(--accent-blue) transition-colors hover:border-(--border-strong)"
          @click="refreshDetails()"
        >
          <RefreshCw
            class="h-4 w-4"
            aria-hidden="true"
          />

          {{ t('github.retry') }}
        </button>
      </div>

      <!-- Calendar disabled -->
      <div
        v-else-if="detailsStatus === 'success'"
        class="surface-card rounded-2xl p-5"
      >
        <p class="text-sm text-(--text-muted)">
          {{ t('github.calendarUnavailable') }}
        </p>
      </div>

      <!-- GraphQL loading -->
      <div
        v-else
        class="surface-card rounded-2xl p-5"
        role="status"
      >
        <p class="text-sm text-(--text-secondary)">
          {{ t('github.loadingCalendar') }}
        </p>
      </div>
  
      <!-- Featured repositories -->
      <div
        v-if="featuredRepositories.length > 0"
        class="mt-10"
        data-testid="github-repositories"
        aria-labelledby="github-repositories-heading"
      >
        <div
          class="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"
        >
          <div>
            <h3
              id="github-repositories-heading"
              class="text-xl font-bold text-(--text-primary) sm:text-2xl"
            >
              {{ t('github.featuredRepositories') }}
            </h3>

            <p class="mt-2 text-sm text-(--text-secondary)">
              {{
                repositorySelectionIsPinned
                  ? t('github.pinnedRepositoriesDescription')
                  : t('github.fallbackRepositoriesDescription')
              }}
            </p>
          </div>

          <a
            v-if="allRepositoriesUrl"
            :href="allRepositoriesUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-(--accent-blue) transition-colors hover:text-(--accent-violet)"
          >
            {{ t('github.viewAllRepositories') }}

            <ArrowUpRight
              class="h-4 w-4"
              aria-hidden="true"
            />
          </a>
        </div>

        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <GitHubRepositoryCard
            v-for="repository in featuredRepositories"
            :key="repository.name"
            :repository="repository"
            :owner="profile?.login ?? 'fernandalarocca'"
            :pinned="repositorySelectionIsPinned"
          />
        </div>
      </div>
    </div>
  </section>
</template>
