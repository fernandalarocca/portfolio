import { siteConfig } from '~/data/site.config'
import type { LocaleCode, ResumeLocaleConfig, SiteConfig } from '~/types/portfolio'
import { isSafeUrl } from '~/utils/sanitize'

export interface AvailableResumeEntry extends ResumeLocaleConfig {
  locale: LocaleCode
  path: string
}

/**
 * Extracts only resume configurations that are marked available and have a valid file path.
 * Prevents broken links or dead download buttons when PDFs are not yet published.
 */
export function getAvailableResumes(config: SiteConfig = siteConfig): AvailableResumeEntry[] {
  const entries: Array<[LocaleCode, ResumeLocaleConfig]> = [
    ['pt-BR', config.resume['pt-BR']],
    ['en-US', config.resume['en-US']]
  ]

  return entries
    .filter(([, item]) => item.available && isSafeUrl(item.path))
    .map(([locale, item]) => ({
      ...item,
      locale,
      path: item.path as string
    }))
}

export function useResume() {
  const availableResumes = computed(() => getAvailableResumes(siteConfig))
  const hasAnyResume = computed(() => availableResumes.value.length > 0)
  const hasMultipleResumes = computed(() => availableResumes.value.length > 1)

  return {
    availableResumes,
    hasAnyResume,
    hasMultipleResumes
  }
}
