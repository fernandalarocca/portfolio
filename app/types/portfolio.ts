export type LocaleCode = 'pt-BR' | 'en-US'

export interface LocalizedText {
  'pt-BR': string
  'en-US': string
}

export interface LocalizedList {
  'pt-BR': string[]
  'en-US': string[]
}

export interface NavItem {
  id: string
  href: string
  labelKey: string
}

export interface ExternalLinkConfig {
  label: string
  url: string | null
  visible?: boolean
}

export interface ResumeLocaleConfig {
  label: string
  path: string | null
  fileName: string
  available: boolean
}

export interface SiteConfig {
  siteName: string
  defaultSiteUrl: string
  authorName: string
  localeDefault: LocaleCode
  links: {
    linkedin: string | null
    github: string | null
    email: string | null
  }
  resume: {
    'pt-BR': ResumeLocaleConfig
    'en-US': ResumeLocaleConfig
  }
  avatar: {
    src: string | null
    alt: LocalizedText
  }
  seo: {
    titleTemplate: string
    defaultTitle: LocalizedText
    defaultDescription: LocalizedText
    keywords: LocalizedList
    ogImage: string
  }
}

export interface ProfileData {
  name: string
  role: LocalizedText
  headline: LocalizedText
  location: LocalizedText
  currentPosition: LocalizedText
  codeSnippet: {
    filename: string
    roleValue: string
    focusAreas: string[]
    status: string
  }
  about: {
    paragraphs: LocalizedList
    pillars: Array<{
      id: string
      icon: string
      title: LocalizedText
      description: LocalizedText
    }>
    softSkills: LocalizedList
  }
}

export interface ExperienceItem {
  id: string
  role: LocalizedText
  company: LocalizedText | null
  organizationShort?: string | null
  period: LocalizedText | null
  isCurrent?: boolean
  location?: LocalizedText | null
  summary: LocalizedText
  responsibilities: LocalizedList
  technologies: string[]
  projectSlugs?: string[]
}

export type SkillCategoryId = 'languages' | 'frontend' | 'backend' | 'databases' | 'cms' | 'tools' | 'ai'

export interface SkillItem {
  id: string
  name: string
  category: SkillCategoryId
  description?: LocalizedText
}

export interface SkillCategory {
  id: SkillCategoryId
  title: LocalizedText
  icon: string
  skills: SkillItem[]
}

export type ProjectCategoryId = 'innovation-ecosystem' | 'public-management' | 'web-systems' | 'web-development'

export interface ProjectImage {
  src: string
  alt: LocalizedText
  caption?: LocalizedText
}

export interface ProjectItem {
  slug: string
  title: LocalizedText
  category: ProjectCategoryId
  categoryLabel: LocalizedText
  shortDescription: LocalizedText
  coverImage: ProjectImage
  context: LocalizedText
  problem: LocalizedText
  solution: LocalizedText
  myRole: LocalizedText
  features: LocalizedList
  technologies: string[]
  technicalChallenges: LocalizedList
  results: LocalizedList | null
  disclaimer?: LocalizedText | null
  gallery: ProjectImage[]
  demoUrl: string | null
  repoUrl: string | null
  experienceIds: string[]
  featured?: boolean
  year?: string | null
}

export type EducationStatus = 'completed' | 'in-progress'

export interface EducationItem {
  id: string
  degree: LocalizedText
  institution: string
  status: EducationStatus
  period: LocalizedText | null
  description: LocalizedText | null
  activities: LocalizedList | null
  coursework: LocalizedList | null
}

export type CertificationCategoryId =
  | 'software-development'
  | 'programming-languages'
  | 'artificial-intelligence'
  | 'innovation'
  | 'public-management'
  | 'professional-development'
  | 'languages'
  | 'culture'

export interface CertificationItem {
  id: string
  title: LocalizedText
  category: CertificationCategoryId
  issuer: LocalizedText | null
  issuedAt: LocalizedText | null
  workloadHours: number | null
  skills: LocalizedList
  certificateUrl: string | null
}

export interface ContactFormPayload {
  name: string
  email: string
  subject: string
  message: string
  website?: string
  elapsedMs?: number
}

export interface ContactValidationErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}
