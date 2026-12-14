<script setup lang="ts">
import { navigationItems } from '~/data/navigation'
import { isSafeUrl } from '~/utils/sanitize'

const { siteConfig, profileData, localizeText, localizeList, currentLocale } = usePortfolioData()
const runtimeConfig = useRuntimeConfig()
const route = useRoute()

const sectionIds = navigationItems.map((item) => item.id)
const { startObserving, stopObserving } = useActiveSection(sectionIds)

onMounted(() => {
  startObserving()
})

onBeforeUnmount(() => {
  stopObserving()
})

const baseUrl = computed(() =>
  (runtimeConfig.public.siteUrl || siteConfig.defaultSiteUrl).replace(/\/$/, '')
)
const canonicalUrl = computed(() => `${baseUrl.value}${route.path}`)
const ogImageUrl = computed(() => `${baseUrl.value}${siteConfig.seo.ogImage}`)

useSeoMeta({
  title: () => localizeText(siteConfig.seo.defaultTitle),
  description: () => localizeText(siteConfig.seo.defaultDescription),
  keywords: () => localizeList(siteConfig.seo.keywords).join(', '),
  author: siteConfig.authorName,
  ogTitle: () => localizeText(siteConfig.seo.defaultTitle),
  ogDescription: () => localizeText(siteConfig.seo.defaultDescription),
  ogType: 'website',
  ogUrl: () => canonicalUrl.value,
  ogImage: () => ogImageUrl.value,
  ogLocale: () => (currentLocale.value === 'en-US' ? 'en_US' : 'pt_BR'),
  twitterCard: 'summary_large_image',
  twitterTitle: () => localizeText(siteConfig.seo.defaultTitle),
  twitterDescription: () => localizeText(siteConfig.seo.defaultDescription),
  twitterImage: () => ogImageUrl.value
})

const sameAsLinks = computed(() =>
  [siteConfig.links.linkedin, siteConfig.links.github].filter((link): link is string =>
    isSafeUrl(link)
  )
)

useHead(() => ({
  link: [
    { rel: 'canonical', href: canonicalUrl.value },
    { rel: 'alternate', hreflang: 'pt-BR', href: `${baseUrl.value}/` },
    { rel: 'alternate', hreflang: 'en-US', href: `${baseUrl.value}/en-US` },
    { rel: 'alternate', hreflang: 'x-default', href: `${baseUrl.value}/` }
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: profileData.name,
        jobTitle: localizeText(profileData.role),
        description: localizeText(profileData.headline),
        url: baseUrl.value,
        sameAs: sameAsLinks.value,
        worksFor: {
          '@type': 'GovernmentOrganization',
          name: 'Secretaria de Inovação e Inteligência Artificial do Estado do Paraná (SEIA)'
        },
        alumniOf: [
          {
            '@type': 'CollegeOrUniversity',
            name: 'Centro Universitário Guairacá'
          },
          {
            '@type': 'CollegeOrUniversity',
            name: 'Universidade Estadual de Ponta Grossa (UEPG)'
          }
        ],
        knowsAbout: [
          'Software Development',
          'Full Stack Development',
          'Back-end Development',
          'Systems Analysis',
          'PHP',
          'Laravel',
          'Vue.js',
          'Nuxt',
          'Artificial Intelligence',
          'Digital Transformation'
        ]
      })
    }
  ]
}))
</script>

<template>
  <div>
    <HeroSection />
    <AboutSection />
    <ExperienceSection />
    <SkillsSection />
    <ProjectsSection />
    <GitHubSection />
    <EducationSection />
    <CertificationsSection />
    <ContactSection />
  </div>
</template>
