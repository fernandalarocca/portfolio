import { describe, expect, it } from 'vitest'

import type {
  GitHubRepository
} from '../../shared/types/github'

import {
  selectGitHubRepositories
} from '~/utils/githubRepositories'

function createRepository(
  name: string,
  overrides: Partial<GitHubRepository> = {}
): GitHubRepository {
  return {
    name,
    url: `https://github.com/fernandalarocca/${name}`,
    description: null,
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    updatedAt: '2026-12-14T12:00:00Z',
    isFork: false,
    isArchived: false,
    ...overrides
  }
}

describe('GitHub repository selection', () => {
  it('preserves the original pinned repository order', () => {
    const repositories = [
      createRepository('portfolio'),
      createRepository('api-hotel'),
      createRepository('biblioteca-tcc')
    ]

    const result = selectGitHubRepositories(
      repositories,
      [
        'biblioteca-tcc',
        'portfolio',
        'api-hotel'
      ],
      'fernandalarocca'
    )

    expect(result.source).toBe('pinned')

    expect(
      result.repositories.map((repository) => repository.name)
    ).toEqual([
      'biblioteca-tcc',
      'portfolio',
      'api-hotel'
    ])
  })

  it('ignores missing and duplicate pinned repositories', () => {
    const repositories = [
      createRepository('portfolio'),
      createRepository('api-hotel')
    ]

    const result = selectGitHubRepositories(
      repositories,
      [
        'portfolio',
        'PORTFOLIO',
        'missing-repository',
        'api-hotel'
      ],
      'fernandalarocca'
    )

    expect(result.source).toBe('pinned')

    expect(
      result.repositories.map((repository) => repository.name)
    ).toEqual([
      'portfolio',
      'api-hotel'
    ])
  })

  it('uses fallback repositories and excludes forks, archives and the profile repository', () => {
    const repositories = [
      createRepository('portfolio'),
      createRepository('biblioteca-tcc'),
      createRepository('forked-project', {
        isFork: true,
        stars: 100
      }),
      createRepository('archived-project', {
        isArchived: true,
        stars: 100
      }),
      createRepository('fernandalarocca'),
      createRepository('another-project', {
        stars: 5
      })
    ]

    const result = selectGitHubRepositories(
      repositories,
      [],
      'fernandalarocca'
    )

    expect(result.source).toBe('fallback')

    expect(
      result.repositories.map((repository) => repository.name)
    ).toEqual([
      'biblioteca-tcc',
      'portfolio',
      'another-project'
    ])
  })

  it('limits the selection without mutating the original repositories', () => {
    const repositories = Array.from(
      { length: 10 },
      (_, index) =>
        createRepository(`project-${index}`, {
          stars: index
        })
    )

    const originalNames = repositories.map(
      (repository) => repository.name
    )

    const result = selectGitHubRepositories(
      repositories,
      [],
      'fernandalarocca'
    )

    expect(result.repositories).toHaveLength(6)

    expect(
      result.repositories.map((repository) => repository.stars)
    ).toEqual([9, 8, 7, 6, 5, 4])

    expect(
      repositories.map((repository) => repository.name)
    ).toEqual(originalNames)
  })
})
