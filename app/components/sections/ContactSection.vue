<script setup lang="ts">
import { ArrowUpRight, Mail } from '@lucide/vue'
import { isSafeUrl } from '~/utils/sanitize'

const { t } = useI18n()
const { siteConfig } = usePortfolioData()

const hasGithub = computed(() => isSafeUrl(siteConfig.links.github))
const hasEmail = computed(() => Boolean(siteConfig.links.email))
</script>

<template>
  <section
    id="contato"
    aria-labelledby="contact-heading"
    class="border-t border-(--border-subtle) py-20 sm:py-24"
  >
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <SectionTitle
        heading-id="contact-heading"
        :eyebrow="t('contact.eyebrow')"
        :title="t('contact.title')"
        :subtitle="t('contact.subtitle')"
      />

      <div class="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-12">
        <!-- Direct Channels Column -->
        <div class="min-w-0 space-y-4 lg:col-span-5">
          <div class="surface-card rounded-2xl p-6">
            <h3
              class="font-mono text-xs font-semibold uppercase tracking-wider text-(--text-muted)"
            >
              {{ t('contact.channelsTitle') }}
            </h3>

            <div class="mt-4 space-y-3">
              <a
                v-if="siteConfig.links.linkedin"
                :href="siteConfig.links.linkedin"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-linkedin-link"
                class="flex items-center justify-between rounded-xl border border-(--border-subtle) bg-(--bg-canvas) p-4 transition-colors hover:border-brand-blue dark:hover:border-brand-cyan"
              >
                <div class="flex items-center gap-3">
                  <span
                    class="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-blue/12 text-brand-blue dark:bg-brand-cyan/12 dark:text-brand-cyan"
                  >
                    <BrandIcon name="linkedin" class="h-5 w-5" />
                  </span>
                  <div>
                    <p class="text-sm font-semibold text-(--text-primary)">LinkedIn</p>
                    <p class="text-xs text-(--text-secondary)">{{ t('contact.linkedinCta') }}</p>
                  </div>
                </div>
                <ArrowUpRight class="h-4 w-4 text-(--text-muted)" aria-hidden="true" />
              </a>

              <a
                v-if="hasGithub && siteConfig.links.github"
                :href="siteConfig.links.github"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-github-link"
                class="flex items-center justify-between rounded-xl border border-(--border-subtle) bg-(--bg-canvas) p-4 transition-colors hover:border-brand-blue dark:hover:border-brand-cyan"
              >
                <div class="flex items-center gap-3">
                  <span
                    class="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-violet/12 text-brand-violet"
                  >
                    <BrandIcon name="github" class="h-5 w-5" />
                  </span>
                  <div>
                    <p class="text-sm font-semibold text-(--text-primary)">GitHub</p>
                    <p class="text-xs text-(--text-secondary)">{{ t('contact.githubCta') }}</p>
                  </div>
                </div>
                <ArrowUpRight class="h-4 w-4 text-(--text-muted)" aria-hidden="true" />
              </a>

              <a
                v-if="hasEmail && siteConfig.links.email"
                :href="`mailto:${siteConfig.links.email}`"
                data-testid="contact-email-link"
                class="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-(--border-subtle) bg-(--bg-canvas) p-4 transition-colors hover:border-brand-blue dark:hover:border-brand-cyan"
              >
                <div class="flex min-w-0 flex-1 items-center gap-3">
                  <span
                    class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-cyan/12 text-brand-cyan"
                  >
                    <Mail
                      class="h-5 w-5"
                      aria-hidden="true"
                    />
                  </span>

                  <div class="min-w-0 flex-1">
                    <p
                      class="text-sm font-semibold [overflow-wrap:anywhere] text-(--text-primary)"
                    >
                      {{ siteConfig.links.email }}
                    </p>

                    <p
                      class="text-xs text-(--text-secondary)"
                    >
                      {{ t('contact.emailCta') }}
                    </p>
                  </div>
                </div>

                <ArrowUpRight
                  class="h-4 w-4 shrink-0 text-(--text-muted)"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        <!-- Form Column -->
        <div class="min-w-0 lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  </section>
</template>
