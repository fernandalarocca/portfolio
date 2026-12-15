import type { GitHubRepository } from '../../shared/types/github'

import {
  githubFallbackRepositories
} from '../data/githubRepositories'

export interface GitHubRepositorySelection {
  repositories: GitHubRepository[]
  source: 'pinned' | 'fallback'
}

const fallbackPriority = new Map(
  githubFallbackRepositories.map(
    (name, index) => [name.toLowerCase(), index]
  )
)

export function selectGitHubRepositories(
  repositories: readonly GitHubRepository[],
  pinnedRepositoryNames: readonly string[],
  username: string,
  limit = 6
): GitHubRepositorySelection {
  const repositoryMap = new Map(
    repositories.map(
      (repository) => [
        repository.name.toLowerCase(),
        repository
      ]
    )
  )

  const uniquePinnedNames = [
    ...new Set(
      pinnedRepositoryNames.map(
        (name) => name.toLowerCase()
      )
    )
  ]

  const pinnedRepositories = uniquePinnedNames.flatMap(
    (name) => {
      const repository = repositoryMap.get(name)

      return repository ? [repository] : []
    }
  )

  if (pinnedRepositories.length > 0) {
    return {
      repositories: pinnedRepositories.slice(0, limit),
      source: 'pinned'
    }
  }

  const fallbackRepositories = [
    ...repositoryMap.values()
  ]
    .filter(
      (repository) =>
        !repository.isFork &&
        !repository.isArchived &&
        repository.name.toLowerCase() !== username.toLowerCase()
    )
    .sort((a, b) => {
      const priorityA =
        fallbackPriority.get(a.name.toLowerCase()) ??
        githubFallbackRepositories.length

      const priorityB =
        fallbackPriority.get(b.name.toLowerCase()) ??
        githubFallbackRepositories.length

      const dateA = Date.parse(a.updatedAt) || 0
      const dateB = Date.parse(b.updatedAt) || 0

      return (
        priorityA - priorityB ||
        b.stars - a.stars ||
        dateB - dateA ||
        a.name.localeCompare(b.name, 'en')
      )
    })
    .slice(0, limit)

  return {
    repositories: fallbackRepositories,
    source: 'fallback'
  }
}
