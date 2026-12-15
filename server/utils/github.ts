
import type {
  GitHubOverview,
  GitHubRepository
} from '../../shared/types/github'

const username = 'fernandalarocca'
const apiBase = 'https://api.github.com'

interface RestProfile {
  login: string
  name: string | null
  avatar_url: string
  html_url: string
  public_repos: number
}

interface RestRepository {
  name: string
  html_url: string
  description: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  updated_at: string
  private: boolean
  fork: boolean
  archived: boolean
  owner: {
    login: string
  }
}

async function githubRequest<T>(
  path: string,
  token: string
): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'fernanda-larocca-portfolio'
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  const response = await fetch(`${apiBase}${path}`, {
    headers,
    signal: AbortSignal.timeout(5000)
  })

  if (!response.ok) {
    throw new Error(`GitHub API returned ${response.status}`)
  }

  return (await response.json()) as T
}

async function getRepositories(
  token: string
): Promise<GitHubRepository[]> {
  const repositories: GitHubRepository[] = []

  for (let page = 1; page <= 10; page++) {
    const result = await githubRequest<RestRepository[]>(
      `/users/${username}/repos?type=owner&sort=updated&direction=desc&per_page=100&page=${page}`,
      token
    )

    for (const repo of result) {
      if (
        repo.private !== false ||
        repo.owner.login.toLowerCase() !== username
      ) {
        continue
      }

      repositories.push({
        name: repo.name,
        url: repo.html_url,
        description: repo.description,
        language: repo.language,
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        updatedAt: repo.updated_at,
        isFork: repo.fork,
        isArchived: repo.archived
      })
    }

    if (result.length < 100) {
      return repositories
    }
  }

  throw new Error('GitHub repository pagination limit reached')
}

export function summarizeLanguages(
  repositories: GitHubRepository[]
) {
  const counts = new Map<string, number>()

  for (const repo of repositories) {
    if (
      repo.isFork ||
      repo.isArchived ||
      repo.name === username ||
      !repo.language
    ) {
      continue
    }

    counts.set(
      repo.language,
      (counts.get(repo.language) ?? 0) + 1
    )
  }

  return Array.from(counts, ([name, count]) => ({
    name,
    count
  })).sort(
    (a, b) =>
      b.count - a.count || a.name.localeCompare(b.name)
  )
}

export async function getGitHubOverview(
  token = ''
): Promise<GitHubOverview> {
  const [profile, repositories] = await Promise.all([
    githubRequest<RestProfile>(
      `/users/${username}`,
      token
    ),
    getRepositories(token)
  ])

  return {
    profile: {
      login: profile.login,
      name: profile.name,
      avatarUrl: profile.avatar_url,
      url: profile.html_url,
      publicRepos: profile.public_repos
    },

    totalStars: repositories.reduce(
      (total, repo) => total + repo.stars,
      0
    ),

    totalForks: repositories.reduce(
      (total, repo) => total + repo.forks,
      0
    ),

    repositories,
    languages: summarizeLanguages(repositories),
    fetchedAt: new Date().toISOString()
  }
}
