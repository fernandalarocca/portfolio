<script setup lang="ts">
import { Code2, Mail } from '@lucide/vue'
import { navigationItems } from '~/data/navigation'
import { isSafeUrl } from '~/utils/sanitize'

const { t } = useI18n()
const { siteConfig, profileData, localizeText } = usePortfolioData()
const localePath = useLocalePath()
const currentYear = new Date().getFullYear()

const hasGithub = computed(() => isSafeUrl(siteConfig.links.github))
const hasEmail = computed(() => Boolean(siteConfig.links.email))
</script>

<template>
  <footer class="border-t border-(--border-subtle) bg-(--bg-surface) py-12">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col justify-between gap-8 md:flex-row md:items-center">
        <div>
          <div class="flex items-center gap-2.5">
            <span
              class="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-brand-blue/40 bg-brand-navy font-mono text-xs font-bold text-white"
              aria-hidden="true"
            >
              F<span class="text-brand-cyan">L</span>
            </span>
            <span class="text-base font-semibold text-(--text-primary)">
              {{ profileData.name }}
            </span>
          </div>
          <p class="mt-2 text-sm text-(--text-secondary)">
            {{ localizeText(profileData.role) }}
          </p>
        </div>

        <nav :aria-label="t('nav.mainLabel')" class="flex flex-wrap gap-x-5 gap-y-2">
          <a
            v-for="item in navigationItems"
            :key="item.id"
            :href="`${localePath('/')}${item.href}`"
            class="text-sm text-(--text-secondary) transition-colors hover:text-(--text-primary)"
          >
            {{ t(item.labelKey) }}
          </a>
        </nav>

        <div class="flex items-center gap-2.5">
          <a
            v-if="siteConfig.links.linkedin"
            :href="siteConfig.links.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="t('hero.linkedinLabel')"
            class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-(--border-subtle) bg-(--bg-canvas) text-(--text-secondary) transition-colors hover:border-brand-blue hover:text-brand-blue dark:hover:border-brand-cyan dark:hover:text-brand-cyan"
          >
            <BrandIcon name="linkedin" class="h-4 w-4" />
          </a>

          <a
            v-if="hasGithub && siteConfig.links.github"
            :href="siteConfig.links.github"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="t('hero.githubLabel')"
            class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-(--border-subtle) bg-(--bg-canvas) text-(--text-secondary) transition-colors hover:border-brand-blue hover:text-brand-blue dark:hover:border-brand-cyan dark:hover:text-brand-cyan"
          >
            <BrandIcon name="github" class="h-4 w-4" />
          </a>

          <a
            v-if="hasEmail && siteConfig.links.email"
            :href="`mailto:${siteConfig.links.email}`"
            :aria-label="t('hero.emailLabel')"
            class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-(--border-subtle) bg-(--bg-canvas) text-(--text-secondary) transition-colors hover:border-brand-blue hover:text-brand-blue dark:hover:border-brand-cyan dark:hover:text-brand-cyan"
          >
            <Mail class="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div
        class="mt-8 flex flex-col items-start justify-between gap-3 border-t border-(--border-subtle) pt-6 text-xs text-(--text-muted) sm:flex-row sm:items-center"
      >
        <p>© {{ currentYear }} {{ profileData.name }}. {{ t('footer.rights') }}</p>
        <p class="inline-flex items-center gap-1.5 font-mono">
          <Code2 class="h-3.5 w-3.5 text-brand-cyan" aria-hidden="true" />
          <span>{{ t('footer.builtWith') }}</span>
        </p>
      </div>
    </div>
  </footer>
</template>
