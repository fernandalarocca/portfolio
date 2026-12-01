import { certificationCategories, certificationsData } from '~/data/certifications'
import { educationData } from '~/data/education'
import { experiencesData } from '~/data/experiences'
import { navigationItems } from '~/data/navigation'
import { profileData } from '~/data/profile'
import { projectsData } from '~/data/projects'
import { siteConfig } from '~/data/site.config'
import { skillCategoriesData } from '~/data/skills'
import type { LocaleCode, LocalizedList, LocalizedText } from '~/types/portfolio'

/**
 * Provides typed, locale-aware access to all centralized portfolio data.
 */
export function usePortfolioData() {
  const { locale } = useI18n()

  const currentLocale = computed<LocaleCode>(() => (locale.value === 'en-US' ? 'en-US' : 'pt-BR'))

  const localizeText = (value: LocalizedText | null | undefined): string => {
    if (!value) return ''
    return value[currentLocale.value] ?? value['pt-BR']
  }

  const localizeList = (value: LocalizedList | null | undefined): string[] => {
    if (!value) return []
    return value[currentLocale.value] ?? value['pt-BR']
  }

  const getProjectBySlug = (slug: string) =>
    projectsData.find((project) => project.slug === slug) ?? null

  return {
    currentLocale,
    localizeText,
    localizeList,
    siteConfig,
    navigationItems,
    profileData,
    experiencesData,
    skillCategoriesData,
    projectsData,
    educationData,
    certificationsData,
    certificationCategories,
    getProjectBySlug
  }
}
