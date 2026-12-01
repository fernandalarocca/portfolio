import type {
  ExperienceItem,
  ProjectCategoryId,
  ProjectItem,
  SkillCategory
} from '~/types/portfolio'

export interface ProjectFilterCriteria {
  category: ProjectCategoryId | 'all'
  technology: string | 'all'
}

export interface SkillAssociations {
  skillName: string
  experiences: ExperienceItem[]
  projects: ProjectItem[]
}

/**
 * Normalizes technology labels so equivalent variants match consistently
 * (e.g. "HTML" / "HTML5", "CSS" / "CSS3").
 */
export function normalizeTechName(name: string): string {
  const cleaned = name.trim().toLowerCase()
  if (cleaned === 'html') return 'html5'
  if (cleaned === 'css') return 'css3'
  return cleaned
}

/**
 * Filters projects by category and/or technology.
 */
export function filterProjects(
  projects: ProjectItem[],
  criteria: ProjectFilterCriteria
): ProjectItem[] {
  return projects.filter((project) => {
    const matchesCategory = criteria.category === 'all' || project.category === criteria.category

    if (!matchesCategory) {
      return false
    }

    if (criteria.technology === 'all') {
      return true
    }

    const targetTech = normalizeTechName(criteria.technology)
    return project.technologies.some((tech) => normalizeTechName(tech) === targetTech)
  })
}

/**
 * Collects unique, sorted technology tags used across all registered projects.
 */
export function extractProjectTechnologies(projects: ProjectItem[]): string[] {
  const seen = new Map<string, string>()

  for (const project of projects) {
    for (const tech of project.technologies) {
      const normalized = normalizeTechName(tech)
      if (!seen.has(normalized)) {
        seen.set(normalized, tech)
      }
    }
  }

  return Array.from(seen.values()).sort((a, b) => a.localeCompare(b))
}

/**
 * Resolves all experiences and projects associated with a given skill name.
 */
export function resolveSkillAssociations(
  skillName: string,
  experiences: ExperienceItem[],
  projects: ProjectItem[]
): SkillAssociations {
  const target = normalizeTechName(skillName)

  const matchingExperiences = experiences.filter((exp) =>
    exp.technologies.some((tech) => normalizeTechName(tech) === target)
  )

  const matchingProjects = projects.filter((project) =>
    project.technologies.some((tech) => normalizeTechName(tech) === target)
  )

  return {
    skillName,
    experiences: matchingExperiences,
    projects: matchingProjects
  }
}

/**
 * Checks whether a skill has at least one associated experience or project.
 */
export function countSkillUsage(
  skillName: string,
  experiences: ExperienceItem[],
  projects: ProjectItem[]
): number {
  const { experiences: exps, projects: projs } = resolveSkillAssociations(
    skillName,
    experiences,
    projects
  )
  return exps.length + projs.length
}

export function flattenSkills(categories: SkillCategory[]): string[] {
  return categories.flatMap((category) => category.skills.map((skill) => skill.name))
}
