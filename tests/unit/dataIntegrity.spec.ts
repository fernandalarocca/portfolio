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

  it('keeps official LinkedIn link and avoids invented GitHub/email when unconfigured', () => {
    expect(siteConfig.links.linkedin).toBe('https://www.linkedin.com/in/fernanda-larocca')
    expect(siteConfig.links.github).toBeNull()
    expect(siteConfig.links.email).toBeNull()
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
    expect(experiencesData[0]?.id).toBe('residente-tecnica-seia')
    expect(experiencesData[0]?.isCurrent).toBe(true)
    expect(experiencesData[3]?.id).toBe('suporte-tecnico')
  })

  it('organizes all 6 technical skill categories without percentages', () => {
    expect(skillCategoriesData).toHaveLength(6)
    const totalSkills = skillCategoriesData.reduce((acc, cat) => acc + cat.skills.length, 0)
    expect(totalSkills).toBe(28)
  })

  it('includes both required projects with complete metadata', () => {
    expect(projectsData.map((p) => p.slug)).toEqual([
      'vale-das-araucarias',
      'ciclo-descomplica-parana'
    ])
    expect(projectsData[0]?.demoUrl).toBe('https://portalvaledasaraucarias.com.br/')
    expect(projectsData[1]?.demoUrl).toBeNull()
  })

  it('contains both academic education records and initial 9 certifications', () => {
    expect(educationData).toHaveLength(2)
    expect(certificationsData).toHaveLength(9)
    const holocaustCourse = certificationsData.find(
      (c) => c.id === 'memoria-historia-direitos-humanos'
    )
    expect(holocaustCourse?.issuer).toBe('Museu do Holocausto')
  })
})
