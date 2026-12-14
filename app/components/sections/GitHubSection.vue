
<script setup lang="ts">
import { ArrowUpRight } from '@lucide/vue'
import { isSafeUrl } from '~/utils/sanitize'

const { t } = useI18n()
const { siteConfig } = usePortfolioData()

const hasGithub = computed(() => isSafeUrl(siteConfig.links.github))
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

      <div
        class="surface-card flex flex-col gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <div class="flex items-center gap-4">
          <div
            class="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-(--border-subtle) bg-(--bg-canvas)"
          >
            <BrandIcon
              name="github"
              class="h-8 w-8 text-(--text-primary)"
              aria-hidden="true"
            />
          </div>

          <div class="min-w-0">
            <h3 class="text-lg font-semibold text-(--text-primary)">
              Fernanda Larocca
            </h3>

            <p class="font-mono text-sm text-(--accent-cyan)">
              @fernandalarocca
            </p>

            <p class="mt-1 text-sm text-(--text-secondary)">
              {{ t('github.profileDescription') }}
            </p>
          </div>
        </div>

        <a
          v-if="hasGithub && siteConfig.links.github"
          :href="siteConfig.links.github"
          target="_blank"
          rel="noopener noreferrer"
          data-testid="github-profile-link"
          class="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-brand-blue px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-blue/90"
        >
          <BrandIcon name="github" class="h-4 w-4" aria-hidden="true" />

          {{ t('github.viewProfile') }}

          <ArrowUpRight class="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>
