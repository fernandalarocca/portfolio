import { describe, expect, it } from 'vitest'
import ptBR from '../../i18n/locales/pt-BR.json'
import enUS from '../../i18n/locales/en-US.json'
import { certificationsData } from '~/data/certifications'
import { educationData } from '~/data/education'
import { experiencesData } from '~/data/experiences'
import { projectsData } from '~/data/projects'
import { siteConfig } from '~/data/site.config'
import { skillCategoriesData } from '~/data/skills'
import { getAvailableResumes } from '~/composables/useResume'

function collectKeys(obj: Record<string, unknown>, prefix = ''): string[] {
  return Object.entries(obj).flatMap(([key, value]) => {
    const fullKey = prefix ? `${prefix}.${key}` : key
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      return collectKeys(value as Record<string, unknown>, fullKey)
    }
    return [fullKey]
  })
}

describe('Portfolio centralized data & i18n integrity', () => {
  it('maintains exact key parity between pt-BR and en-US locales', () => {
    const ptKeys = collectKeys(ptBR).sort()
    const enKeys = collectKeys(enUS).sort()
    expect(ptKeys).toEqual(enKeys)
  })

  it('keeps official professional contact links', () => {
    expect(siteConfig.links.linkedin).toBe(
    'https://www.linkedin.com/in/fernanda-larocca'
    )
    expect(siteConfig.links.github).toBe(
    'https://github.com/fernandalarocca'
    )
    expect(siteConfig.links.email).toBe(
    'fernandacolacovaz@hotmail.com'
    )
  })

  it('exposes no broken resume links when PDFs are not yet published', () => {
    expect(getAvailableResumes(siteConfig)).toEqual([])

    const configuredMock = {
      ...siteConfig,
      resume: {
        'pt-BR': {
          label: 'Currículo (PT-BR)',
          path: '/docs/curriculo-pt.pdf',
          fileName: 'curriculo-pt.pdf',
          available: true
        },
        'en-US': {
          label: 'Resume (EN-US)',
          path: '/docs/resume-en.pdf',
          fileName: 'resume-en.pdf',
          available: true
        }
      }
    }
    expect(getAvailableResumes(configuredMock)).toHaveLength(2)
  })

  it('lists experiences in descending order starting with SEIA', () => {
    expect(experiencesData).toHaveLength(4)

    expect(experiencesData[0]?.id).toBe('residente-tecnico-seia')

    expect(experiencesData[0]?.isCurrent).toBe(true)

    expect(experiencesData[3]?.id).toBe('suporte-tecnico')
  })

  it('organizes technical skills into valid and unique categories', () => {
    const categoryIds = skillCategoriesData.map(
      (category) => category.id
    )

    expect(categoryIds).toEqual(
      expect.arrayContaining([
        'languages',
        'frontend',
        'backend',
        'databases',
        'cms',
        'tools',
        'ai'
      ])
    )

    expect(new Set(categoryIds).size).toBe(categoryIds.length)

    for (const category of skillCategoriesData) {
      expect(category.skills.length).toBeGreaterThan(0)

      expect(
        category.skills.every(
          (skill) => skill.category === category.id
        )
      ).toBe(true)
    }
  })

  it('includes required projects with complete metadata', () => {
    const slugs = projectsData.map((project) => project.slug)

    expect(slugs).toEqual(
      expect.arrayContaining([
        'vale-das-araucarias',
        'ciclo-descomplica-parana',
        'portfolio-profissional'
      ])
    )

    expect(new Set(slugs).size).toBe(slugs.length)

    expect(
      projectsData.find(
        (p) => p.slug === 'vale-das-araucarias'
      )?.demoUrl
    ).toBe('https://portalvaledasaraucarias.com.br/')

    expect(
      projectsData.find(
        (p) => p.slug === 'ciclo-descomplica-parana'
      )?.demoUrl
    ).toBeNull()

    expect(
      projectsData.find(
        (p) => p.slug === 'portfolio-profissional'
      )?.demoUrl
    ).toBe('https://portfolio-nu-steel-35.vercel.app/')
  })

  it('contains required education and certification records', () => {
    expect(
      educationData.map((item) => item.id)
    ).toEqual(
      expect.arrayContaining([
        'pos-gestao-publica-uepg',
        'ads-guairaca'
      ])
    )

    const certificationIds = certificationsData.map(
      (item) => item.id
    )

    expect(certificationIds.length).toBeGreaterThanOrEqual(17)

    expect(new Set(certificationIds).size).toBe(
      certificationIds.length
    )

    const holocaustCourse = certificationsData.find(
      (c) => c.id === 'museu-holocausto'
    )

    expect(
      holocaustCourse?.issuedAt?.['pt-BR']
    ).toBe('Museu do Holocausto de Curitiba')
  })

  it('references valid experience IDs in projects', () => {
    const experienceIds = new Set(
      experiencesData.map((experience) => experience.id)
    )

    for (const project of projectsData) {
      for (const id of project.experienceIds) {
        expect(
          experienceIds.has(id),
          `Unknown experience: ${project.slug} / ${id}`
        ).toBe(true)
      }
    }
  })
})
