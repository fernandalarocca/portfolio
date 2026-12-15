
export interface GitHubProfile {
  login: string
  name: string | null
  avatarUrl: string
  url: string
  publicRepos: number
}

export interface GitHubRepository {
  name: string
  url: string
  description: string | null
  language: string | null
  stars: number
  forks: number
  updatedAt: string
  isFork: boolean
  isArchived: boolean
}

export interface GitHubLanguage {
  name: string
  count: number
}

export interface GitHubOverview {
  profile: GitHubProfile
  totalStars: number
  totalForks: number
  repositories: GitHubRepository[]
  languages: GitHubLanguage[]
  fetchedAt: string
}

export type GitHubContributionLevel = 0 | 1 | 2 | 3 | 4

export interface GitHubContributionDay {
  date: string
  count: number
  level: GitHubContributionLevel
  weekday: number
}

export interface GitHubContributionWeek {
  days: GitHubContributionDay[]
}

export interface GitHubContributionCalendar {
  totalContributions: number
  weeks: GitHubContributionWeek[]
}

export interface GitHubDetails {
  pinnedRepositoryNames: string[]
  calendar: GitHubContributionCalendar | null
  fetchedAt: string
}
