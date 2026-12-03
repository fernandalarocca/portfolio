<script setup lang="ts">
import { ArrowLeft, CheckCircle2, Cpu, ExternalLink, Layers, ShieldAlert } from '@lucide/vue'
import { isSafeUrl } from '~/utils/sanitize'

const route = useRoute()
const { t } = useI18n()
const localePath = useLocalePath()
const runtimeConfig = useRuntimeConfig()
const { siteConfig, getProjectBySlug, experiencesData, localizeText, localizeList, currentLocale } =
  usePortfolioData()

const slug = computed(() => String(route.params.slug ?? ''))
const project = computed(() => getProjectBySlug(slug.value))

if (!project.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Project not found'
  })
}

const relatedExperiences = computed(() =>
  experiencesData.filter((exp) => project.value?.experienceIds.includes(exp.id))
)

const hasDemo = computed(() => isSafeUrl(project.value?.demoUrl))
const hasRepo = computed(() => isSafeUrl(project.value?.repoUrl))

const baseUrl = computed(() =>
  (runtimeConfig.public.siteUrl || siteConfig.defaultSiteUrl).replace(/\/$/, '')
)
const canonicalUrl = computed(() => `${baseUrl.value}${route.path}`)
const ogImageUrl = computed(() => `${baseUrl.value}${project.value?.coverImage.src ?? ''}`)

useSeoMeta({
  title: () => `${localizeText(project.value?.title)} | Fernanda Larocca`,
  description: () => localizeText(project.value?.shortDescription),
  ogTitle: () => `${localizeText(project.value?.title)} — Fernanda Larocca`,
  ogDescription: () => localizeText(project.value?.shortDescription),
  ogType: 'article',
  ogUrl: () => canonicalUrl.value,
  ogImage: () => ogImageUrl.value,
  ogLocale: () => (currentLocale.value === 'en-US' ? 'en_US' : 'pt_BR'),
  twitterCard: 'summary_large_image',
  twitterTitle: () => `${localizeText(project.value?.title)} — Fernanda Larocca`,
  twitterDescription: () => localizeText(project.value?.shortDescription),
  twitterImage: () => ogImageUrl.value
})

useHead(() => ({
  link: [
    { rel: 'canonical', href: canonicalUrl.value },
    {
      rel: 'alternate',
      hreflang: 'pt-BR',
      href: `${baseUrl.value}/projetos/${slug.value}`
    },
    {
      rel: 'alternate',
      hreflang: 'en-US',
      href: `${baseUrl.value}/en-US/projetos/${slug.value}`
    }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: localizeText(project.value?.title),
        description: localizeText(project.value?.shortDescription),
        author: {
          '@type': 'Person',
          name: siteConfig.authorName
        },
        url: canonicalUrl.value,
        keywords: project.value?.technologies.join(', ')
      })
    }
  ]
}))
</script>

<template>
  <div v-if="project" class="pt-24 pb-20 sm:pt-28 sm:pb-24">
    <div class="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
      <!-- Breadcrumb / Back Navigation -->
      <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
        <NuxtLink
          :to="`${localePath('/')}#projetos`"
          data-testid="back-to-projects"
          class="inline-flex items-center gap-2 rounded-lg border border-(--border-subtle) bg-(--bg-surface) px-3.5 py-2 text-sm font-medium text-(--text-secondary) transition-colors hover:border-(--border-strong) hover:text-(--text-primary)"
        >
          <ArrowLeft class="h-4 w-4" aria-hidden="true" />
          <span>{{ t('projects.backToProjects') }}</span>
        </NuxtLink>

        <span
          class="rounded-full border border-brand-cyan/30 bg-brand-cyan/10 px-3 py-1 font-mono text-xs font-medium text-(--accent-blue) dark:text-(--accent-cyan)"
        >
          {{ localizeText(project.categoryLabel) }}
        </span>
      </div>

      <!-- Hero Header -->
      <header class="space-y-4">
        <h1
          class="text-3xl font-extrabold tracking-tight text-(--text-primary) sm:text-4xl lg:text-5xl"
        >
          {{ localizeText(project.title) }}
        </h1>
        <p class="max-w-3xl text-base leading-relaxed text-(--text-secondary) sm:text-lg">
          {{ localizeText(project.shortDescription) }}
        </p>

        <!-- External Action Links -->
        <div v-if="hasDemo || hasRepo" class="flex flex-wrap gap-3 pt-2">
          <a
            v-if="hasDemo && project.demoUrl"
            :href="project.demoUrl"
            target="_blank"
            rel="noopener noreferrer"
            data-testid="project-detail-demo-link"
            class="inline-flex items-center gap-2 rounded-xl bg-brand-blue px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-blue/90"
          >
            <span>{{ t('projects.visitSite') }}</span>
            <ExternalLink class="h-4 w-4" aria-hidden="true" />
          </a>

          <a
            v-if="hasRepo && project.repoUrl"
            :href="project.repoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 rounded-xl border border-(--border-subtle) bg-(--bg-surface) px-4 py-2.5 text-sm font-semibold text-(--text-primary) transition-colors hover:border-(--border-strong)"
          >
            <BrandIcon name="github" class="h-4 w-4" />
            <span>{{ t('projects.viewRepo') }}</span>
          </a>
        </div>
      </header>

      <!-- Cover Image -->
      <figure class="surface-card mt-8 overflow-hidden rounded-2xl">
        <img
          :src="project.coverImage.src"
          :alt="localizeText(project.coverImage.alt)"
          width="960"
          height="560"
          class="aspect-[16/9] w-full object-cover"
        />
        <figcaption
          v-if="project.coverImage.caption"
          class="border-t border-(--border-subtle) px-5 py-3 text-xs text-(--text-secondary)"
        >
          {{ localizeText(project.coverImage.caption) }}
        </figcaption>
      </figure>

      <!-- Main Detail Grid -->
      <div class="mt-10 grid gap-6 lg:grid-cols-12">
        <div class="space-y-6 lg:col-span-8">
          <section class="surface-card rounded-2xl p-6 sm:p-7">
            <h2
              class="font-mono text-xs font-semibold uppercase tracking-wider text-(--accent-cyan)"
            >
              {{ t('projects.detail.context') }}
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-(--text-secondary) sm:text-base">
              {{ localizeText(project.context) }}
            </p>
          </section>

          <div class="grid gap-6 sm:grid-cols-2">
            <section class="surface-card rounded-2xl p-6">
              <h2
                class="font-mono text-xs font-semibold uppercase tracking-wider text-(--accent-violet)"
              >
                {{ t('projects.detail.problem') }}
              </h2>
              <p class="mt-3 text-sm leading-relaxed text-(--text-secondary)">
                {{ localizeText(project.problem) }}
              </p>
            </section>

            <section class="surface-card rounded-2xl p-6">
              <h2
                class="font-mono text-xs font-semibold uppercase tracking-wider text-(--accent-cyan)"
              >
                {{ t('projects.detail.solution') }}
              </h2>
              <p class="mt-3 text-sm leading-relaxed text-(--text-secondary)">
                {{ localizeText(project.solution) }}
              </p>
            </section>
          </div>

          <section class="surface-card rounded-2xl p-6 sm:p-7">
            <h2
              class="font-mono text-xs font-semibold uppercase tracking-wider text-(--accent-blue) dark:text-(--accent-cyan)"
            >
              {{ t('projects.detail.myRole') }}
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-(--text-secondary) sm:text-base">
              {{ localizeText(project.myRole) }}
            </p>
          </section>

          <section class="surface-card rounded-2xl p-6 sm:p-7">
            <h2
              class="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-(--text-muted)"
            >
              <Layers class="h-4 w-4 text-brand-cyan" aria-hidden="true" />
              <span>{{ t('projects.detail.features') }}</span>
            </h2>
            <ul class="mt-4 grid gap-2.5 sm:grid-cols-2">
              <li
                v-for="(feature, idx) in localizeList(project.features)"
                :key="idx"
                class="flex items-start gap-2 text-sm text-(--text-secondary)"
              >
                <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
                <span>{{ feature }}</span>
              </li>
            </ul>
          </section>

          <section class="surface-card rounded-2xl p-6 sm:p-7">
            <h2
              class="font-mono text-xs font-semibold uppercase tracking-wider text-(--text-muted)"
            >
              {{ t('projects.detail.challenges') }}
            </h2>
            <ul class="mt-4 space-y-2.5 text-sm leading-relaxed text-(--text-secondary)">
              <li
                v-for="(challenge, idx) in localizeList(project.technicalChallenges)"
                :key="idx"
                class="flex items-start gap-2.5"
              >
                <span
                  class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-violet"
                  aria-hidden="true"
                />
                <span>{{ challenge }}</span>
              </li>
            </ul>
          </section>

          <section
            v-if="project.results && localizeList(project.results).length > 0"
            class="surface-card rounded-2xl p-6 sm:p-7"
          >
            <h2 class="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-500">
              {{ t('projects.detail.results') }}
            </h2>
            <ul class="mt-4 space-y-2 text-sm text-(--text-secondary)">
              <li
                v-for="(result, idx) in localizeList(project.results)"
                :key="idx"
                class="flex items-start gap-2"
              >
                <CheckCircle2 class="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                <span>{{ result }}</span>
              </li>
            </ul>
          </section>
        </div>

        <!-- Sidebar Metadata -->
        <aside class="space-y-6 lg:col-span-4">
          <div class="surface-card rounded-2xl p-6">
            <h2
              class="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-(--text-muted)"
            >
              <Cpu class="h-4 w-4 text-brand-cyan" aria-hidden="true" />
              <span>{{ t('projects.detail.technologies') }}</span>
            </h2>
            <ul class="mt-4 flex flex-wrap gap-2">
              <li
                v-for="tech in project.technologies"
                :key="tech"
                class="rounded-lg border border-(--border-subtle) bg-(--bg-canvas) px-3 py-1.5 font-mono text-xs font-medium text-(--text-primary)"
              >
                {{ tech }}
              </li>
            </ul>
          </div>

          <div v-if="relatedExperiences.length > 0" class="surface-card rounded-2xl p-6">
            <h2
              class="font-mono text-xs font-semibold uppercase tracking-wider text-(--text-muted)"
            >
              {{ t('projects.detail.relatedExperiences') }}
            </h2>
            <ul class="mt-3 space-y-2.5">
              <li v-for="exp in relatedExperiences" :key="exp.id">
                <NuxtLink
                  :to="`${localePath('/')}#exp-${exp.id}`"
                  class="block rounded-xl border border-(--border-subtle) bg-(--bg-canvas) p-3 transition-colors hover:border-brand-cyan"
                >
                  <p class="text-sm font-semibold text-(--text-primary)">
                    {{ localizeText(exp.role) }}
                  </p>
                  <p v-if="exp.organizationShort" class="mt-0.5 text-xs text-(--text-secondary)">
                    {{ exp.organizationShort }}
                  </p>
                </NuxtLink>
              </li>
            </ul>
          </div>

          <div
            class="glass-surface rounded-2xl p-5 text-xs leading-relaxed text-(--text-secondary)"
          >
            <div class="flex items-start gap-2.5">
              <ShieldAlert class="mt-0.5 h-4 w-4 shrink-0 text-brand-cyan" aria-hidden="true" />
              <p>{{ t('projects.detail.confidentialityNote') }}</p>
            </div>
          </div>
        </aside>
      </div>

      <!-- Gallery -->
      <section v-if="project.gallery.length > 0" class="mt-12">
        <h2 class="mb-5 text-xl font-bold text-(--text-primary)">
          {{ t('projects.detail.gallery') }}
        </h2>
        <ProjectGallery
        :images="project.gallery"
        :disclaimer="project.disclaimer"
        />
      </section>
    </div>
  </div>
</template>
