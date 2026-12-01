<script setup lang="ts">
import { ArrowRight, ChevronDown, Download, FileText, Mail, MapPin, Terminal } from '@lucide/vue'
import { isSafeUrl } from '~/utils/sanitize'

const { t } = useI18n()
const { siteConfig, profileData, localizeText } = usePortfolioData()
const { availableResumes, hasAnyResume, hasMultipleResumes } = useResume()
const { requestWithSubject } = useContactAvailability()

const isResumeMenuOpen = ref(false)

const hasGithub = computed(() => isSafeUrl(siteConfig.links.github))
const hasEmail = computed(() => Boolean(siteConfig.links.email))

const handleRequestResume = () => {
  requestWithSubject(t('hero.ctaRequestResume'))
}

const closeResumeMenu = () => {
  isResumeMenuOpen.value = false
}
</script>

<template>
  <section
    id="inicio"
    aria-labelledby="hero-heading"
    class="bg-dev-grid relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
  >
    <!-- Subtle ambient gradient accents -->
    <div
      class="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-brand-blue/15 blur-3xl dark:bg-brand-blue/20"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-brand-violet/10 blur-3xl dark:bg-brand-violet/15"
      aria-hidden="true"
    />

    <div class="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <!-- Primary Content -->
        <Motion
          :initial="{ opacity: 1, y: 10 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.3 }"
          class="min-w-0 lg:col-span-7"
        >
          <div
            class="mb-5 inline-flex items-center gap-2 rounded-full border border-(--border-subtle) bg-(--bg-surface) px-3.5 py-1.5 text-xs font-medium text-(--text-secondary)"
          >
            <span class="h-2 w-2 rounded-full bg-brand-cyan" aria-hidden="true" />
            <span>{{ localizeText(profileData.currentPosition) }}</span>
            <span class="text-(--text-muted)" aria-hidden="true">•</span>
            <span class="inline-flex items-center gap-1 text-(--text-muted)">
              <MapPin class="h-3 w-3" aria-hidden="true" />
              {{ localizeText(profileData.location) }}
            </span>
          </div>

          <h1
            id="hero-heading"
            class="text-4xl font-extrabold tracking-tight text-(--text-primary) sm:text-5xl lg:text-6xl"
          >
            {{ profileData.name }}
          </h1>

          <p class="mt-3 font-mono text-base font-medium text-gradient-brand sm:text-lg">
            {{ localizeText(profileData.role) }}
          </p>

          <p class="mt-5 max-w-2xl text-base leading-relaxed text-(--text-secondary) sm:text-lg">
            {{ localizeText(profileData.headline) }}
          </p>

          <!-- CTAs -->
          <div class="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projetos"
              data-testid="hero-cta-projects"
              class="inline-flex items-center gap-2 rounded-xl bg-brand-blue px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-blue/90"
            >
              <span>{{ t('hero.ctaProjects') }}</span>
              <ArrowRight class="h-4 w-4" aria-hidden="true" />
            </a>

            <!-- Resume Download (when configured) -->
            <div v-if="hasAnyResume" class="relative">
              <a
                v-if="!hasMultipleResumes && availableResumes[0]"
                :href="availableResumes[0].path"
                :download="availableResumes[0].fileName"
                data-testid="hero-cta-resume-download"
                class="inline-flex items-center gap-2 rounded-xl border border-(--border-subtle) bg-(--bg-surface) px-5 py-3 text-sm font-semibold text-(--text-primary) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--border-strong)"
              >
                <Download class="h-4 w-4 text-brand-cyan" aria-hidden="true" />
                <span>{{ t('hero.ctaResume') }}</span>
              </a>

              <template v-else>
                <button
                  type="button"
                  data-testid="hero-cta-resume-menu"
                  :aria-expanded="isResumeMenuOpen"
                  aria-haspopup="menu"
                  class="inline-flex items-center gap-2 rounded-xl border border-(--border-subtle) bg-(--bg-surface) px-5 py-3 text-sm font-semibold text-(--text-primary) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--border-strong)"
                  @click="isResumeMenuOpen = !isResumeMenuOpen"
                >
                  <Download class="h-4 w-4 text-brand-cyan" aria-hidden="true" />
                  <span>{{ t('hero.ctaResume') }}</span>
                  <ChevronDown class="h-4 w-4 text-(--text-muted)" aria-hidden="true" />
                </button>

                <div
                  v-if="isResumeMenuOpen"
                  role="menu"
                  class="surface-card absolute left-0 z-20 mt-2 w-56 rounded-xl p-1.5 shadow-xl"
                >
                  <p class="px-3 py-1.5 text-xs font-medium text-(--text-muted)">
                    {{ t('hero.resumeSelectTitle') }}
                  </p>
                  <a
                    v-for="item in availableResumes"
                    :key="item.locale"
                    role="menuitem"
                    :href="item.path"
                    :download="item.fileName"
                    class="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-(--text-primary) transition-colors hover:bg-(--bg-canvas)"
                    @click="closeResumeMenu"
                  >
                    <span>{{ item.label }}</span>
                    <FileText class="h-4 w-4 text-brand-cyan" aria-hidden="true" />
                  </a>
                </div>
              </template>
            </div>

            <!-- Fallback functional action when PDF resume is not yet uploaded -->
            <a
              v-else
              href="#contato"
              data-testid="hero-cta-resume-request"
              class="inline-flex items-center gap-2 rounded-xl border border-(--border-subtle) bg-(--bg-surface) px-5 py-3 text-sm font-semibold text-(--text-primary) transition-all duration-200 hover:-translate-y-0.5 hover:border-(--border-strong)"
              @click="handleRequestResume"
            >
              <FileText class="h-4 w-4 text-brand-cyan" aria-hidden="true" />
              <span>{{ t('hero.ctaRequestResume') }}</span>
            </a>
          </div>

          <!-- Social Links (only registered links rendered) -->
          <div class="mt-8 flex flex-wrap items-center gap-3">
            <a
              v-if="siteConfig.links.linkedin"
              :href="siteConfig.links.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-linkedin-link"
              :aria-label="t('hero.linkedinLabel')"
              class="inline-flex items-center gap-2 rounded-lg border border-(--border-subtle) bg-(--bg-surface) px-3.5 py-2 text-xs font-medium text-(--text-secondary) transition-colors hover:border-brand-blue hover:text-brand-blue dark:hover:border-brand-cyan dark:hover:text-brand-cyan"
            >
              <BrandIcon name="linkedin" class="h-4 w-4" />
              <span>LinkedIn</span>
            </a>

            <a
              v-if="hasGithub && siteConfig.links.github"
              :href="siteConfig.links.github"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-github-link"
              :aria-label="t('hero.githubLabel')"
              class="inline-flex items-center gap-2 rounded-lg border border-(--border-subtle) bg-(--bg-surface) px-3.5 py-2 text-xs font-medium text-(--text-secondary) transition-colors hover:border-brand-blue hover:text-brand-blue dark:hover:border-brand-cyan dark:hover:text-brand-cyan"
            >
              <BrandIcon name="github" class="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              v-if="hasEmail && siteConfig.links.email"
              :href="`mailto:${siteConfig.links.email}`"
              data-testid="hero-email-link"
              :aria-label="t('hero.emailLabel')"
              class="inline-flex items-center gap-2 rounded-lg border border-(--border-subtle) bg-(--bg-surface) px-3.5 py-2 text-xs font-medium text-(--text-secondary) transition-colors hover:border-brand-blue hover:text-brand-blue dark:hover:border-brand-cyan dark:hover:text-brand-cyan"
            >
              <Mail class="h-4 w-4" aria-hidden="true" />
              <span>{{ siteConfig.links.email }}</span>
            </a>
          </div>
        </Motion>

        <!-- Bento Visual Panel: Portrait Frame + Developer Metadata Card -->
        <Motion
          :initial="{ opacity: 1, y: 12 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.3 }"
          class="min-w-0 space-y-4 lg:col-span-5"
        >
          <!-- Professional Portrait Slot -->
          <div class="glass-surface relative overflow-hidden rounded-2xl p-4 sm:p-5">
            <div
              class="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl border border-(--border-subtle) bg-brand-navy"
            >
              <img
                v-if="siteConfig.avatar.src"
                :src="siteConfig.avatar.src"
                :alt="localizeText(siteConfig.avatar.alt)"
                class="h-full w-full object-cover"
                fetchpriority="high"
                width="640"
                height="480"
              />
              <div
                v-else
                class="relative flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center"
              >
                <div
                  class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.28),transparent_55%),radial-gradient(circle_at_bottom_left,rgba(124,58,237,0.22),transparent_55%)]"
                  aria-hidden="true"
                />
                <div
                  class="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-brand-cyan/40 bg-brand-navy/90 font-mono text-2xl font-bold text-white shadow-md"
                >
                  F<span class="text-brand-cyan">L</span>
                </div>
                <div class="relative space-y-1">
                  <p class="text-sm font-semibold text-white">{{ profileData.name }}</p>
                  <p class="font-mono text-xs text-brand-slate">
                    {{ t('hero.portraitPlaceholderCaption') }}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Developer Interface Accent Card -->
          <div
            class="overflow-hidden rounded-2xl border border-slate-700/60 bg-(--bg-code) text-slate-100 shadow-lg"
            aria-label="Developer profile summary"
          >
            <div class="flex items-center justify-between border-b border-slate-800 px-4 py-2.5">
              <div class="flex items-center gap-1.5" aria-hidden="true">
                <span class="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                <span class="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span class="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span class="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
                <Terminal class="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                {{ profileData.codeSnippet.filename }}
              </span>
            </div>

            <pre
              tabindex="0"
              aria-label="Profile TypeScript code snippet"
              class="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:text-[13px]"
            ><code><span class="text-violet-300">export const</span> <span class="text-cyan-300">profile</span> = {
  <span class="text-slate-300">role:</span> <span class="text-emerald-300">'{{ profileData.codeSnippet.roleValue }}'</span>,
  <span class="text-slate-300">current:</span> <span class="text-emerald-300">'{{ profileData.codeSnippet.status }}'</span>,
  <span class="text-slate-300">focus:</span> [
    <span class="text-amber-300">'{{ profileData.codeSnippet.focusAreas[0] }}'</span>,
    <span class="text-amber-300">'{{ profileData.codeSnippet.focusAreas[1] }}'</span>,
    <span class="text-amber-300">'{{ profileData.codeSnippet.focusAreas[2] }}'</span>,
    <span class="text-amber-300">'{{ profileData.codeSnippet.focusAreas[3] }}'</span>
  ]
}</code></pre>
          </div>
        </Motion>
      </div>

      <!-- Subtle scroll hint -->
      <div class="mt-12 flex justify-center lg:mt-16">
        <a
          href="#sobre"
          class="inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-xs text-(--text-muted) transition-colors hover:text-brand-cyan"
        >
          <span>{{ t('hero.scrollHint') }}</span>
          <ChevronDown class="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
</template>
