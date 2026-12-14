
import { describe, expect, it } from 'vitest'
import { experiencesData } from '~/data/experiences'
import { projectsData } from '~/data/projects'
import {
  extractProjectTechnologies,
  filterProjects,
  normalizeTechName,
  resolveSkillAssociations
} from '~/utils/projectFilters'

describe('projectFilters utilities', () => {
  it('normalizes HTML/HTML5 and CSS/CSS3 consistently', () => {
    expect(normalizeTechName('HTML')).toBe('html5')
    expect(normalizeTechName('HTML5')).toBe('html5')
    expect(normalizeTechName('CSS')).toBe('css3')
    expect(normalizeTechName('CSS3')).toBe('css3')
  })

  it('filters projects by category and technology', () => {
    expect(
      filterProjects(projectsData, {
        category: 'all',
        technology: 'all'
      })
    ).toEqual(projectsData)

    const laravelProjects = filterProjects(projectsData, {
      category: 'all',
      technology: 'Laravel'
    })

    expect(
      laravelProjects.map((p) => p.slug)
    ).toEqual(['ciclo-descomplica-parana'])

    const innovationTypeScriptProjects = filterProjects(
      projectsData,
      {
        category: 'innovation-ecosystem',
        technology: 'TypeScript'
      }
    )

    expect(
      innovationTypeScriptProjects.map((p) => p.slug)
    ).toEqual(['vale-das-araucarias'])

    const incompatible = filterProjects(projectsData, {
      category: 'innovation-ecosystem',
      technology: 'Laravel'
    })

    expect(incompatible).toHaveLength(0)
  })

  it('extracts sorted unique technologies from projects', () => {
    const techs = extractProjectTechnologies(projectsData)

    expect(techs).toContain('PHP')
    expect(techs).toContain('Laravel')
    expect(techs).toContain('PostgreSQL')
    expect(techs).toContain('TypeScript')

    expect(
      new Set(techs.map(normalizeTechName)).size
    ).toBe(techs.length)

    expect(techs).toEqual(
      [...techs].sort((a, b) => a.localeCompare(b))
    )
  })

  it('resolves skill associations across experiences and projects', () => {
    const phpAssoc = resolveSkillAssociations(
      'PHP',
      experiencesData,
      projectsData
    )

    expect(
      phpAssoc.experiences.length
    ).toBeGreaterThanOrEqual(2)

    expect(
      phpAssoc.projects.map((p) => p.slug)
    ).toEqual(['ciclo-descomplica-parana'])

    const cpanelAssoc = resolveSkillAssociations(
      'cPanel',
      experiencesData,
      projectsData
    )

    expect(
      cpanelAssoc.experiences.map((e) => e.id)
    ).toEqual(['suporte-tecnico'])

    expect(cpanelAssoc.projects).toHaveLength(0)
  })
})
